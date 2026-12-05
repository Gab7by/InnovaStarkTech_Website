import 'server-only'
import { createHash } from 'node:crypto'
import { Resend } from 'resend'
import type { ContactInput } from './schema'
import { topicOptions } from './topics'

export type MailEnv = { apiKey: string; to: string; from: string }

export type Mail = {
  from: string
  to: string
  replyTo: string
  subject: string
  text: string
  idempotencyKey: string
}

export type Transport = (mail: Mail) => Promise<{ error: { message: string; name?: string } | null }>

/** Returns null until all three settings exist, so an unfinished setup sends nothing. */
export function readMailEnv(env: Record<string, string | undefined> = process.env): MailEnv | null {
  const { RESEND_API_KEY: apiKey, CONTACT_TO_EMAIL: to, CONTACT_FROM_EMAIL: from } = env
  return apiKey && to && from ? { apiKey, to, from } : null
}

const oneLine = (value: string) => value.replace(/\s+/g, ' ').trim()

export function buildMail(input: ContactInput, env: MailEnv): Mail {
  const topic = topicOptions.find((option) => option.value === input.topic)!.label
  const subject = oneLine(`Website enquiry: ${topic}, from ${input.name}`)
  const text = [
    `Name: ${oneLine(input.name)}`,
    `Email: ${input.email}`,
    input.phone && `Phone: ${oneLine(input.phone)}`,
    input.organisation && `Organisation: ${oneLine(input.organisation)}`,
    `Topic: ${topic}`,
    '',
    input.message,
  ]
    .filter((line) => line !== undefined)
    .join('\n')

  // Resend refuses a reused key with different content, so the key covers everything we send.
  const digest = createHash('sha256').update(JSON.stringify([input.email, subject, text])).digest('hex')

  return {
    from: env.from,
    to: env.to,
    replyTo: input.email,
    subject,
    text,
    idempotencyKey: `contact/${digest}`,
  }
}

/** Local and test stand-in. A message containing "[fail]" is reported as failed. */
export const fakeTransport: Transport = async (mail) => ({
  error: mail.text.includes('[fail]') ? { message: 'fake failure' } : null,
})

export function getTransport(env: MailEnv, processEnv: Record<string, string | undefined> = process.env): Transport {
  if (processEnv.CONTACT_TRANSPORT === 'fake' && processEnv.VERCEL !== '1') return fakeTransport

  const resend = new Resend(env.apiKey)
  return async ({ idempotencyKey, ...mail }) => {
    const { error } = await resend.emails.send(mail, { idempotencyKey })
    return { error }
  }
}
