import { readValues, TRAP_FIELD } from './fields'
import { contactSchema, type ContactInput } from './schema'
import { buildMail, type Mail, type MailEnv, type Transport } from './send'

export type ContactState =
  | { status: 'idle' }
  | { status: 'sent' }
  | {
      status: 'invalid'
      errors: Partial<Record<keyof ContactInput, string>>
      values: Record<string, string>
    }
  | { status: 'limited' | 'failed' | 'unconfigured'; values: Record<string, string> }

type Deps = {
  env: MailEnv | null
  limit: () => Promise<'allowed' | 'limited'>
  transport: (env: MailEnv) => Transport
  wait?: (milliseconds: number) => Promise<unknown>
}

const ATTEMPTS = 3
const pause = (milliseconds: number) => new Promise((resolve) => setTimeout(resolve, milliseconds))

/**
 * A repeat that arrives while the first copy is still sending (a double tap without JavaScript, a
 * second tab) is refused as "concurrent". Asking again with the same key returns the first result.
 */
async function deliver(send: Transport, mail: Mail, wait: NonNullable<Deps['wait']>) {
  let result = await send(mail)
  for (let attempt = 1; attempt < ATTEMPTS && result.error?.name === 'concurrent_idempotent_requests'; attempt++) {
    await wait(1000)
    result = await send(mail)
  }
  return result
}

/** Honeypot, validation, configuration, rate limit, send: in that order. Never logs what was typed. */
export async function submitContact(form: FormData, deps: Deps): Promise<ContactState> {
  // People never see this field. Anything in it came from a bot, which is told all went well.
  if (String(form.get(TRAP_FIELD) ?? '').trim()) return { status: 'sent' }

  const values = readValues(form)
  const parsed = contactSchema.safeParse(values)
  if (!parsed.success) {
    const errors: Partial<Record<keyof ContactInput, string>> = {}
    for (const issue of parsed.error.issues) errors[issue.path[0] as keyof ContactInput] ??= issue.message
    return { status: 'invalid', errors, values }
  }

  if (!deps.env) {
    console.error('contact: email settings are missing, so nothing was sent')
    return { status: 'unconfigured', values }
  }

  if ((await deps.limit()) === 'limited') return { status: 'limited', values }

  try {
    const send = deps.transport(deps.env)
    const { error } = await deliver(send, buildMail(parsed.data, deps.env), deps.wait ?? pause)
    if (!error) return { status: 'sent' }
    console.error('contact: the email provider rejected the enquiry', error.name ?? '')
  } catch {
    console.error('contact: the email provider could not be reached')
  }
  return { status: 'failed', values }
}
