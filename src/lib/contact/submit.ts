import { contactSchema, type ContactInput } from './schema'
import { buildMail, type MailEnv, type Transport } from './send'

const FIELDS = ['name', 'email', 'phone', 'organisation', 'topic', 'message', 'consent'] as const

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
}

/** Honeypot, validation, configuration, rate limit, send: in that order. Never logs what was typed. */
export async function submitContact(form: FormData, deps: Deps): Promise<ContactState> {
  // People never see this field. Anything in it came from a bot, which is told all went well.
  if (String(form.get('website') ?? '').trim()) return { status: 'sent' }

  const values = Object.fromEntries(FIELDS.map((field) => [field, String(form.get(field) ?? '')]))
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
    const { error } = await deps.transport(deps.env)(buildMail(parsed.data, deps.env))
    if (!error) return { status: 'sent' }
    console.error('contact: the email provider rejected the enquiry')
  } catch {
    console.error('contact: the email provider could not be reached')
  }
  return { status: 'failed', values }
}
