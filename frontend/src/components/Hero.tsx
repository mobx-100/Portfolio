import { ArrowUpRight } from 'lucide-react'
import { useProfile } from '../context/ProfileContext'
import { profileMeta } from '../data/content'
import './Hero.css'

export function Hero() {
  const { profile } = useProfile()

  if (!profile) return null

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero__top">
        <div className="hero__status">
          <p className="hero__now">
            <span className="hero__badge">
              <span className="hero__dot" aria-hidden="true" />
              Available
            </span>
            <span>{profileMeta.status}</span>
          </p>
          <p className="hero__updated">Updated {profileMeta.updated}</p>
        </div>
        <div className="hero__avatar" aria-hidden="true">
          GG
        </div>
      </div>

      <h1 id="hero-title" className="hero__title">
        <span className="hero__mark" aria-hidden="true">
          #
        </span>
        {profile.name}
      </h1>

      <p className="hero__lead">
        <strong>{profile.role}.</strong> {profile.bio}
      </p>

      <div className="hero__ctas">
        <a className="hero__primary" href={profile.github} target="_blank" rel="noreferrer">
          GitHub
          <ArrowUpRight size={14} strokeWidth={2.5} aria-hidden="true" />
        </a>
        <a className="hero__secondary" href={profile.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        {profile.resume_url && (
          <a className="hero__secondary" href={profile.resume_url} target="_blank" rel="noreferrer">
            Resume (PDF)
          </a>
        )}
      </div>

      <ul className="hero__tags" aria-label="Focus areas">
        {profileMeta.focus.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
    </section>
  )
}
