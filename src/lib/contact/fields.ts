// Shared with the browser, so no validator or server code here.
export const FIELDS = ['name', 'email', 'phone', 'organisation', 'topic', 'message', 'consent'] as const

/** The hidden spam trap. Named so that no browser or password manager will fill it in. */
export const TRAP_FIELD = 'leave_blank'

/** What the visitor typed, so it can be put back into the form. */
export function readValues(form: FormData): Record<string, string> {
  return Object.fromEntries(FIELDS.map((field) => [field, String(form.get(field) ?? '')]))
}
