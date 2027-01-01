export type ContactPayload = {
  name: string
  email: string
  message: string
}

const API_URL = import.meta.env.VITE_API_URL as string | undefined

/**
 * Sends the contact form to a FastAPI backend at `${VITE_API_URL}/contact`.
 * Expected endpoint: POST /contact with a JSON body matching ContactPayload.
 * The request fails explicitly when VITE_API_URL is not configured.
 */
export async function submitContact(payload: ContactPayload): Promise<void> {
  if (!API_URL) {
    throw new Error('Contact service is not configured.')
  }

  const response = await fetch(`${API_URL.replace(/\/$/, '')}/contact/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...payload,
      subject: 'Portfolio contact form',
    }),
  })

  if (!response.ok) {
    let detail = 'Something went wrong. Please try again or email me directly.'
    try {
      const data = await response.json()
      if (typeof data?.detail === 'string') detail = data.detail
    } catch {
      // Non-JSON error body; keep the generic message.
    }
    throw new Error(detail)
  }
}

export function validateContact({ name, email, message }: ContactPayload) {
  const errors: Partial<Record<keyof ContactPayload, string>> = {}
  if (name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Please enter a valid email.'
  if (message.trim().length < 10) errors.message = 'A few more words, please (10+ characters).'
  if (message.length > 2000) errors.message = 'Please keep it under 2000 characters.'
  return errors
}
