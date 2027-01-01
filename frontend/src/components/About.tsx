import { useProfile } from '../context/ProfileContext'
import { focusAreas } from '../data/content'
import { SectionHeading } from './SectionHeading'
import './About.css'

export function About() {
  const { profile, skills } = useProfile()

  if (!profile) return null

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <SectionHeading id="about-title">About</SectionHeading>

      <p className="about__body">
        {profile.bio} You can find the code on{' '}
        <a className="link link--accent" href={profile.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        .
      </p>

      <blockquote className="about__quote">
        <p className="about__quote-label">How I approach problems</p>
        <p className="about__quote-text">
          Understand the problem before touching the keyboard. Most bugs I&apos;ve fixed were
          really misunderstandings — so I start with the constraints, sketch the data, and only
          then write the simplest code that could work.
        </p>
      </blockquote>

      <ul className="dash-list about__focus">
        {focusAreas.map((area) => (
          <li key={area.title}>
            <strong>{area.title}</strong> — {area.body}
          </li>
        ))}
      </ul>

      <div className="about__skills">
        <SectionHeading id="skills-title" level={3}>
          Skills
        </SectionHeading>
        <dl className="skills" aria-labelledby="skills-title">
          {skills.map((group) => (
            <div key={group.category} className="skills__row">
              <dt>{group.category}</dt>
              <dd>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
