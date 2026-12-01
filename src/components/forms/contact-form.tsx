'use client'

import Link from 'next/link'
import { useActionState, useEffect, useRef, useSyncExternalStore, type ReactNode } from 'react'
import { sendEnquiry } from '@/app/contact/actions'
import { pages } from '@/content/pages'
import { readValues, TRAP_FIELD } from '@/lib/contact/fields'
import { topicOptions, topics, type Topic } from '@/lib/contact/topics'
import type { ContactState } from '@/lib/contact/submit'

/** A dropped connection or a newly deployed site must not cost the visitor their message. */
async function sendOrKeep(previous: ContactState, form: FormData): Promise<ContactState> {
  try {
    return await sendEnquiry(previous, form)
  } catch {
    return { status: 'failed', values: readValues(form) }
  }
}

const never = () => () => {}

/** False in the server's HTML and during hydration, true once the page is interactive. */
const useInteractive = () =>
  useSyncExternalStore(
    never,
    () => true,
    () => false,
  )

const control =
  'mt-2 block min-h-12 w-full rounded-field border border-line-strong bg-surface-2 px-3 py-2 text-ink aria-invalid:border-error'

type FieldProps = { id: string; 'aria-invalid'?: true; 'aria-describedby'?: string }

function Field({
  name,
  label,
  error,
  children,
}: {
  name: string
  label: string
  error?: string
  children: (props: FieldProps) => ReactNode
}) {
  const errorId = `${name}-error`

  return (
    <div>
      <label htmlFor={name} className="font-semibold">
        {label}
      </label>
      {children({ id: name, 'aria-invalid': error ? true : undefined, 'aria-describedby': error ? errorId : undefined })}
      {error && (
        <p id={errorId} className="mt-2 text-small text-error">
          {error}
        </p>
      )}
    </div>
  )
}

export function ContactForm() {
  // The server's HTML must hold the server action itself, so the form works without JavaScript.
  const [state, action, pending] = useActionState<ContactState, FormData>(
    useInteractive() ? sendOrKeep : sendEnquiry,
    { status: 'idle' },
  )
  const statusBox = useRef<HTMLDivElement>(null)
  const topic = useRef<HTMLSelectElement>(null)
  const copy = pages.contact

  // The page is static, so the topic in the address is applied in the browser.
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get('topic')
    if (wanted && topic.current) topic.current.value = topics.includes(wanted as Topic) ? wanted : 'other'
  }, [])

  useEffect(() => {
    if (state.status !== 'idle') statusBox.current?.focus()
  }, [state])

  const values: Record<string, string> = 'values' in state ? state.values : {}
  const errors = state.status === 'invalid' ? state.errors : {}

  return (
    <div>
      <div
        id="enquiry-status"
        ref={statusBox}
        tabIndex={-1}
        aria-live="polite"
        className={
          state.status === 'idle'
            ? ''
            : `mb-8 rounded-card border bg-surface-1 p-5 ${state.status === 'sent' ? 'border-success' : 'border-error'}`
        }
      >
        {state.status !== 'idle' && <p>{copy[state.status]}</p>}
        {(state.status === 'failed' || state.status === 'limited' || state.status === 'unconfigured') && (
          <a href="#reach-us" className="text-link mt-1 inline-flex min-h-11 items-center">
            {copy.otherWays}
          </a>
        )}
      </div>

      {state.status !== 'sent' && (
        // Remounted with each reply so every field, including the list, starts from what was typed.
        <form key={JSON.stringify(values)} action={action} className="flex flex-col gap-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <Field name="name" label="Your name" error={errors.name}>
              {(props) => (
                <input {...props} name="name" autoComplete="name" required minLength={2} maxLength={100} defaultValue={values.name} className={control} />
              )}
            </Field>
            <Field name="email" label="Email address" error={errors.email}>
              {(props) => (
                <input {...props} name="email" type="email" autoComplete="email" required maxLength={254} defaultValue={values.email} className={control} />
              )}
            </Field>
            <Field name="phone" label="Phone (optional)" error={errors.phone}>
              {(props) => (
                <input {...props} name="phone" type="tel" autoComplete="tel" maxLength={30} defaultValue={values.phone} className={control} />
              )}
            </Field>
            <Field name="organisation" label="Organisation (optional)" error={errors.organisation}>
              {(props) => (
                <input {...props} name="organisation" autoComplete="organization" maxLength={120} defaultValue={values.organisation} className={control} />
              )}
            </Field>
          </div>

          <Field name="topic" label="Topic" error={errors.topic}>
            {(props) => (
              <select {...props} ref={topic} name="topic" defaultValue={values.topic || 'other'} className={control}>
                {topicOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            )}
          </Field>

          <Field name="message" label="Your message" error={errors.message}>
            {(props) => (
              <textarea {...props} name="message" rows={6} required minLength={20} maxLength={4000} defaultValue={values.message} className={control} />
            )}
          </Field>

          {/* Spam trap: kept off screen and out of the tab order. */}
          <div aria-hidden="true" className="absolute -left-[9999px]">
            <label htmlFor={TRAP_FIELD}>Leave this empty</label>
            <input
              id={TRAP_FIELD}
              name={TRAP_FIELD}
              tabIndex={-1}
              autoComplete="off"
              data-1p-ignore
              data-lpignore="true"
            />
          </div>

          <div>
            <label className="flex min-h-11 items-start gap-3">
              <input
                type="checkbox"
                name="consent"
                required
                defaultChecked={values.consent === 'on'}
                aria-invalid={errors.consent ? true : undefined}
                aria-describedby={errors.consent ? 'consent-error' : undefined}
                className="mt-1 size-5 shrink-0 accent-orange"
              />
              <span>
                I have read the{' '}
                <Link href="/privacy" className="text-link">
                  privacy notice
                </Link>{' '}
                and agree to be contacted about this enquiry.
              </span>
            </label>
            {errors.consent && (
              <p id="consent-error" className="mt-2 text-small text-error">
                {errors.consent}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={pending}
            className="min-h-12 rounded-full bg-orange px-8 font-semibold text-canvas hover:bg-orange-hover disabled:opacity-70 sm:self-start"
          >
            {pending ? copy.sending : copy.send}
          </button>
        </form>
      )}
    </div>
  )
}
