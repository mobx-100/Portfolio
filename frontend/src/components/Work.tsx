import { useProfile } from '../context/ProfileContext'
import { ProjectItem } from './ProjectItem'
import { SectionHeading } from './SectionHeading'

export function Work() {
  const { projects } = useProfile()

  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <SectionHeading id="work-title">Work</SectionHeading>
      <p className="section-intro">
        Selected projects — mostly full-stack apps and backend services built to learn something
        properly.
      </p>
      <p className="hint">Each project links to its source; live demos are on the way.</p>

      <ul className="project-list">
        {projects.map((project) => (
          <ProjectItem key={project.slug} project={project} />
        ))}
      </ul>
    </section>
  )
}
