import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../types/profile'
import './ProjectItem.css'

type ProjectItemProps = {
  project: Project
}

export function ProjectItem({ project }: ProjectItemProps) {
  const titleId = `project-${project.slug}`

  return (
    <li className="project" aria-labelledby={titleId}>
      <div className="project__head">
        <h3 id={titleId} className="project__title">
          <a href={project.github_url} target="_blank" rel="noreferrer">
            {project.title}
          </a>
        </h3>
        <span className="project__repo">github/{project.slug}</span>
      </div>

      <p className="project__desc">{project.description}</p>

      <div className="project__foot">
        <ul className="project__stack" aria-label="Technology stack">
          {project.tech_stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <div className="project__links">
          <a href={project.github_url} target="_blank" rel="noreferrer">
            GitHub
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
          {project.live_url ? (
            <a href={project.live_url} target="_blank" rel="noreferrer">
              Live demo
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          ) : (
            <span className="project__pending">Live demo — soon</span>
          )}
        </div>
      </div>
    </li>
  )
}
