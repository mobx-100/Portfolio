import { useState, type FormEvent } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { submitContact, validateContact, type ContactPayload } from '../lib/contact'

type Status = 'idle' | 'sending' | 'sent' | 'error'

const emptyForm: ContactPayload = { name: '', email: '', message: '' }

export function ContactForm() {
  const [values, setValues] = useState<ContactPayload>(emptyForm)
  const [errors, setErrors] = useState<Partial<Record<keyof ContactPayload, string>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [serverError, setServerError] = useState('')

  function update(field: keyof ContactPayload, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validateContact(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setStatus('sending')
    setServerError('')
    try {
      await submitContact({
        name: values.name.trim(),
        email: values.email.trim(),
        message: values.message.trim(),
      })
      setStatus('sent')
      setValues(emptyForm)
    } catch (error) {
      setStatus('error')
      setServerError(error instanceof Error ? error.message : 'Something went wrong.')
    }
  }

  if (status === 'sent') {
    return (
      <div className="contact-form contact-form--sent" role="status">
        <Check size={16} aria-hidden="true" />
        <p>
          Thanks — your message is on its way. I usually reply within a couple of days.{' '}
          <button type="button" className="contact-form__reset" onClick={() => setStatus('idle')}>
            Send another
          </button>
        </p>
      </div>
    )
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="contact-form__row">
        <Field
          id="contact-name"
          label="Name"
          error={errors.name}
          input={
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              value={values.name}
              onChange={(e) => update('name', e.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
            />
          }
        />
        <Field
          id="contact-email"
          label="Email"
          error={errors.email}
          input={
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={values.email}
              onChange={(e) => update('email', e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
            />
          }
        />
      </div>

      <Field
        id="contact-message"
        label="Message"
        error={errors.message}
        input={
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            maxLength={2000}
            placeholder="What are you working on?"
            value={values.message}
            onChange={(e) => update('message', e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
          />
        }
      />

      <div className="contact-form__actions">
        <button type="submit" className="contact-form__submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'}
          {status !== 'sending' && <ArrowRight size={14} strokeWidth={2.5} aria-hidden="true" />}
        </button>
        <p className="contact-form__note" aria-live="polite">
          {status === 'error' ? (
            <span className="contact-form__server-error">{serverError}</span>
          ) : (
            `${values.message.length} / 2000`
          )}
        </p>
      </div>
    </form>
  )
}

type FieldProps = {
  id: string
  label: string
  error?: string
  input: React.ReactNode
}

function Field({ id, label, error, input }: FieldProps) {
  return (
    <div className={`contact-form__field${error ? ' is-invalid' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {input}
      {error && (
        <p id={`${id}-error`} className="contact-form__error">
          {error}
        </p>
      )}
    </div>
  )
}
