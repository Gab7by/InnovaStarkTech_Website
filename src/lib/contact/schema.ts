import { z } from 'zod'
import { topics } from './topics'

export { topics }

const optional = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Use ${max} characters or fewer.`)
    .optional()
    .transform((value) => value || undefined)

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Enter your name.').max(100, 'Use 100 characters or fewer.'),
  email: z
    .string()
    .trim()
    .pipe(z.email('Enter a valid email address.').max(254, 'Use 254 characters or fewer.')),
  phone: optional(30),
  organisation: optional(120),
  topic: z.enum(topics, 'Choose a topic.'),
  // Browsers submit line breaks as two characters but count them as one in the field.
  message: z
    .string()
    .transform((value) => value.replace(/\r\n/g, '\n').trim())
    .pipe(
      z
        .string()
        .min(20, 'Tell us a little more: at least 20 characters.')
        .max(4000, 'Use 4000 characters or fewer.'),
    ),
  consent: z.literal('on', 'Confirm that you have read the privacy notice.'),
})

export type ContactInput = z.infer<typeof contactSchema>
