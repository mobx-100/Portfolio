import { useProfile } from '../context/ProfileContext'
import { ContactForm } from './ContactForm'
import { SectionHeading } from './SectionHeading'
import './Contact.css'

export function Contact() {
  const { profile } = useProfile()

  if (!profile) return null

  const socials = [
    { label: 'GitHub', href: profile.github },
    { label: 'LinkedIn', href: profile.linkedin },
    ...(profile.resume_url ? [{ label: 'Resume', href: profile.resume_url }] : []),
    { label: 'Email', href: `mailto:${profile.email}` },
  ]

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <SectionHeading id="contact-title">Contact</SectionHeading>

      <ul className="dash-list contact__list">
        <li>
          <strong>Hiring?</strong> — I&apos;m looking for internships and new-grad roles.{' '}
          {profile.resume_url && (
            <a
              className="link link--accent"
              href={profile.resume_url}
              target="_blank"
              rel="noreferrer"
            >
              Download my resume (PDF)
            </a>
          )}
        </li>
        <li>
          <strong>Want to collaborate?</strong> — Email{' '}
          <a className="link link--accent" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>{' '}
          or send a note below.
        </li>
      </ul>

      <ContactForm />

      <ul className="contact__socials" aria-label="Elsewhere">
        {socials.map((social) => (
          <li key={social.label}>
            <a
              href={social.href}
              {...(social.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
            >
              {social.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
