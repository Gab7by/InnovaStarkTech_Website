import { afterEach, describe, expect, test, vi } from 'vitest'
import { checkContactLimit } from '@/lib/contact/rate-limit'
import { contactSchema, topics } from '@/lib/contact/schema'
import { buildMail, fakeTransport, getTransport, readMailEnv, type Mail } from '@/lib/contact/send'
import { submitContact } from '@/lib/contact/submit'
import { services } from '@/content/services'

const env = { apiKey: 'test-key', to: 'inbox@fixture.test', from: 'site@fixture.test' }
const valid = {
  name: 'Ama Mensah',
  email: 'ama@fixture.test',
  topic: 'healthtech',
  message: 'We need help managing laboratory results at our clinic.',
  consent: 'on',
}

function form(overrides: Record<string, string> = {}) {
  const data = new FormData()
  for (const [key, value] of Object.entries({ ...valid, ...overrides })) data.set(key, value)
  return data
}

function deps(result: { error: { message: string; name?: string } | null } = { error: null }) {
  const sent: Mail[] = []
  const send = vi.fn(async (mail: Mail): Promise<typeof result> => {
    sent.push(mail)
    return result
  })
  return {
    sent,
    send,
    env,
    limit: vi.fn(async (): Promise<'allowed' | 'limited'> => 'allowed'),
    transport: () => send,
  }
}

afterEach(() => vi.restoreAllMocks())

describe('topics', () => {
  test('are the six services, the ClinisLab demo, partnership and other', () => {
    expect([...topics]).toEqual([...services.map((s) => s.slug), 'clinislab-demo', 'partnership', 'other'])
  })

  test('accept a ClinisLab demo request and name it in the email subject', () => {
    const input = contactSchema.parse({ ...valid, topic: 'clinislab-demo' })
    expect(input.topic).toBe('clinislab-demo')
    expect(buildMail(input, env).subject).toContain('ClinisLab demo')
  })
})

describe('contactSchema', () => {
  test('counts a line break as one character, as the browser does', () => {
    const message = `${'a'.repeat(1999)}\r\n${'b'.repeat(2000)}`
    expect(contactSchema.safeParse({ ...valid, message }).success).toBe(true)
  })

  test('treats empty optional fields as absent', () => {
    const parsed = contactSchema.parse({ ...valid, phone: '  ', organisation: '' })
    expect(parsed.phone).toBeUndefined()
    expect(parsed.organisation).toBeUndefined()
  })

  test.each([
    ['name', 'A'],
    ['name', 'A'.repeat(101)],
    ['email', 'not-an-email'],
    ['topic', 'nonsense'],
    ['message', 'Too short'],
    ['message', 'a'.repeat(4001)],
    ['consent', ''],
  ])('rejects a bad %s', (field, value) => {
    const result = contactSchema.safeParse({ ...valid, [field]: value })
    expect(result.success).toBe(false)
    expect(result.error!.issues[0].path[0]).toBe(field)
  })
})

describe('submitContact', () => {
  test('sends a valid enquiry', async () => {
    const d = deps()
    expect(await submitContact(form(), d)).toEqual({ status: 'sent' })
    expect(d.send).toHaveBeenCalledTimes(1)
    expect(d.sent[0].replyTo).toBe('ama@fixture.test')
  })

  test('quietly drops a submission that fills the hidden field', async () => {
    const d = deps()
    expect(await submitContact(form({ leave_blank: 'spam.test' }), d)).toEqual({ status: 'sent' })
    expect(d.limit).not.toHaveBeenCalled()
    expect(d.send).not.toHaveBeenCalled()
  })

  test('does not drop a real enquiry when a browser autofills a "website" field', async () => {
    const d = deps()
    await submitContact(form({ website: 'https://clinic.test' }), d)
    expect(d.send).toHaveBeenCalledTimes(1)
  })

  const inFlight = { error: { message: 'in progress', name: 'concurrent_idempotent_requests' } }

  test('waits and asks again when the same enquiry is still being sent', async () => {
    const d = deps()
    const wait = vi.fn(async () => {})
    d.send.mockResolvedValueOnce(inFlight)
    expect(await submitContact(form(), { ...d, wait })).toEqual({ status: 'sent' })
    expect(d.send).toHaveBeenCalledTimes(2)
    expect(wait).toHaveBeenCalledTimes(1)
    const keys = d.send.mock.calls.map(([mail]) => mail.idempotencyKey)
    expect(new Set(keys).size).toBe(1)
  })

  test('gives up after three tries rather than claim a send it cannot confirm', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const d = deps(inFlight)
    expect(await submitContact(form(), { ...d, wait: async () => {} })).toMatchObject({ status: 'failed' })
    expect(d.send).toHaveBeenCalledTimes(3)
  })

  test('does not retry other rejections', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const d = deps({ error: { message: 'no', name: 'validation_error' } })
    await submitContact(form(), { ...d, wait: async () => {} })
    expect(d.send).toHaveBeenCalledTimes(1)
  })

  test('returns field errors and keeps what was typed, without using up the limit', async () => {
    const d = deps()
    const state = await submitContact(form({ message: 'Too short' }), d)
    expect(state).toMatchObject({ status: 'invalid', values: { message: 'Too short', name: 'Ama Mensah' } })
    expect(state.status === 'invalid' && state.errors.message).toBeTruthy()
    expect(d.limit).not.toHaveBeenCalled()
  })

  test('stops a limited sender and keeps the message', async () => {
    const d = deps()
    d.limit.mockResolvedValue('limited')
    expect(await submitContact(form(), d)).toMatchObject({ status: 'limited', values: { message: valid.message } })
    expect(d.send).not.toHaveBeenCalled()
  })

  test('says so when email is not set up', async () => {
    const d = deps()
    expect(await submitContact(form(), { ...d, env: null })).toMatchObject({ status: 'unconfigured' })
    expect(d.send).not.toHaveBeenCalled()
  })

  test('reports a rejected send and logs no personal data', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {})
    const state = await submitContact(form(), deps({ error: { message: 'bad address ama@fixture.test' } }))
    expect(state).toMatchObject({ status: 'failed', values: { message: valid.message } })
    expect(log).toHaveBeenCalled()
    expect(JSON.stringify(log.mock.calls)).not.toContain('ama@fixture.test')
  })

  test('reports a thrown send', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const d = deps()
    d.send.mockRejectedValue(new Error('network down'))
    expect(await submitContact(form(), d)).toMatchObject({ status: 'failed' })
  })
})

describe('buildMail', () => {
  const input = contactSchema.parse(valid)

  test('keeps the subject on one line, whatever the name contains', () => {
    const mail = buildMail({ ...input, name: 'A\r\nBcc: x@y.test', organisation: 'Org\nLtd' }, env)
    const breaks = [10, 13, 0x2028, 0x2029].map((code) => String.fromCharCode(code))
    for (const brk of breaks) expect(mail.subject).not.toContain(brk)
    expect(mail.subject).toContain('Bcc: x@y.test')
  })

  test('sends from our address and replies to the visitor', () => {
    const mail = buildMail(input, env)
    expect(mail.from).toBe(env.from)
    expect(mail.to).toBe(env.to)
    expect(mail.replyTo).toBe(valid.email)
    expect(mail.text).toContain(valid.message)
    expect(mail.subject).toContain('HealthTech Solutions')
  })

  test('gives a repeat of the same enquiry the same key, and any change a new one', () => {
    const key = buildMail(input, env).idempotencyKey
    expect(key).toMatch(/^contact\/[0-9a-f]{64}$/)
    expect(buildMail({ ...input }, env).idempotencyKey).toBe(key)
    expect(buildMail({ ...input, message: `${input.message} Soon.` }, env).idempotencyKey).not.toBe(key)
    // Resend rejects a reused key whose content differs, so the phone number must count too.
    expect(buildMail({ ...input, phone: '0200000000' }, env).idempotencyKey).not.toBe(key)
  })
})

describe('mail settings', () => {
  test('are complete or absent', () => {
    const full = { RESEND_API_KEY: 'k', CONTACT_TO_EMAIL: 't@fixture.test', CONTACT_FROM_EMAIL: 'f@fixture.test' }
    expect(readMailEnv(full)).toEqual({ apiKey: 'k', to: 't@fixture.test', from: 'f@fixture.test' })
    expect(readMailEnv({ ...full, CONTACT_TO_EMAIL: '' })).toBeNull()
    expect(readMailEnv({})).toBeNull()
  })

  test('allow the fake transport locally but never on Vercel', () => {
    expect(getTransport(env, { CONTACT_TRANSPORT: 'fake' })).toBe(fakeTransport)
    expect(getTransport(env, { CONTACT_TRANSPORT: 'fake', VERCEL: '1' })).not.toBe(fakeTransport)
    expect(getTransport(env, {})).not.toBe(fakeTransport)
  })
})

describe('checkContactLimit', () => {
  const headers = new Headers()
  const run = (result: { rateLimited: boolean; error?: 'not-found' | 'blocked' }) =>
    checkContactLimit(headers, { onVercel: true, check: async () => result })

  test('limits when the firewall says so', async () => {
    expect(await run({ rateLimited: true })).toBe('limited')
    expect(await run({ rateLimited: false, error: 'blocked' })).toBe('limited')
    expect(await run({ rateLimited: false })).toBe('allowed')
  })

  test('allows but logs when the rule is missing', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(await run({ rateLimited: false, error: 'not-found' })).toBe('allowed')
    expect(log).toHaveBeenCalledWith(expect.stringContaining('contact-form'))
  })

  test('allows when the check itself fails, so enquiries are not lost', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const check = async () => {
      throw new Error('timeout')
    }
    expect(await checkContactLimit(headers, { onVercel: true, check })).toBe('allowed')
  })

  test('asks the contact-form rule with a short timeout', async () => {
    const check = vi.fn(async () => ({ rateLimited: false }))
    await checkContactLimit(headers, { onVercel: true, check })
    expect(check).toHaveBeenCalledWith('contact-form', { headers, timeout: 1000 })
  })

  test('is skipped away from Vercel', async () => {
    const check = vi.fn(async () => ({ rateLimited: true }))
    expect(await checkContactLimit(headers, { onVercel: false, check })).toBe('allowed')
    expect(check).not.toHaveBeenCalled()
  })
})
