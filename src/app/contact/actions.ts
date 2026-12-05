'use server'

import { headers } from 'next/headers'
import { checkContactLimit } from '@/lib/contact/rate-limit'
import { getTransport, readMailEnv } from '@/lib/contact/send'
import { submitContact, type ContactState } from '@/lib/contact/submit'

export async function sendEnquiry(_previous: ContactState, form: FormData): Promise<ContactState> {
  const requestHeaders = await headers()

  return submitContact(form, {
    env: readMailEnv(),
    limit: () => checkContactLimit(requestHeaders),
    transport: getTransport,
  })
}
