import { Github, ExternalLink, Code, Clock, CheckCircle, AlertCircle } from 'lucide-react'
import { getAllProjects } from '@/lib/content'
import { formatDate } from '@/lib/utils'
import type { Project } from '@/lib/types'
import Link from 'next/link'

export const metadata = {
  title: 'Projects',
  description: 'Open-source research projects, tools, and implementations.',
}

const statusConfig = {
  active: { label: 'Active', icon: CheckCircle, badge: 'badge-primary' },
  completed: { label: 'Completed', icon: Code, badge: 'badge-secondary' },
  archived: { label: 'Archived', icon: AlertCircle, badge: 'badge-outline' },
}

export default function ProjectsPage() {
  const projects = getAllProjects()

  const featured = projects.filter(p => p.featured)
  const regular = projects.filter(p => !p.featured)

  return (
    <div className="py-12 lg:py-16">
      <div className="container">
        <header className="mb-12">
          <h1 className="text-h1 mb-4">
            Projects
          </h1>
          <p className="text-lead max-w-2xl">
            Open-source tools, libraries, and research implementations.
            {projects.length} projects spanning strong-field physics, COLTRIMS analysis, and computational methods.
          </p>
        </header>

        {/* Featured Projects */}
        {featured.length > 0 && (
          <section className="mb-16" aria-labelledby="featured-projects-heading">
            <h2 id="featured-projects-heading" className="text-h2 mb-6 flex items-center gap-2">
              <span className="text-[var(--accent)]" aria-hidden="true">?</span>
              Featured Projects
            </h2>
            <div className="grid-auto-fit">
              {featured.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </section>
        )}

        {/* All Projects */}
        <section aria-labelledby="all-projects-heading">
          <h2 id="all-projects-heading" className="text-h2 mb-6">
            All Projects
          </h2>

          {regular.length === 0 && featured.length === 0 && (
            <div className="empty-state">
              <Code className="empty-state-icon h-16 w-16" aria-hidden="true" />
              <h3 className="empty-state-title">No Projects Yet</h3>
              <p className="empty-state-description">
                Add your projects by creating markdown files in 
                <code className="text-[var(--accent)]">src/content/projects/</code>.
                Include title, description, technologies, GitHub/demo links, and status.
              </p>
            </div>
          )}

          <div className="grid-auto-fit">
            {regular.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>

          {regular.length === 0 && featured.length > 0 && (
            <div className="text-center py-12 text-[var(--ink-3)]">
              No additional projects at this time.
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const status = statusConfig[project.status]
  const StatusIcon = status.icon

  return (
    <article>
      <div className="card card-interactive">
        <div className="card-header">
          <div className="flex items-start justify-between gap-4 mb-3">
            <div className="flex-1 min-w-0">
              <h3 className="text-h4 line-clamp-1">{project.title}</h3>
            </div>
            <span className={`badge ${status.badge} flex items-center gap-1 whitespace-nowrap shrink-0`}>
              <StatusIcon className="h-3 w-3" aria-hidden="true" />
              {status.label}
            </span>
          </div>
        </div>
        <div className="card-body">
          <p className="text-body text-[var(--ink-2)] flex-1">{project.description}</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.technologies.slice(0, 6).map((tech) => (
              <span key={tech} className="badge badge-secondary text-xs">{tech}</span>
            ))}
            {project.technologies.length > 6 && (
              <span className="badge badge-outline text-xs">
                +{project.technologies.length - 6} more
              </span>
            )}
          </div>

          <div className="mt-4 pt-4 border-t border-[var(--line)] flex flex-wrap items-center gap-4 text-sm text-[var(--ink-3)]">
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" aria-hidden="true" />
              Started {formatDate(project.startDate)}
            </span>
            {project.endDate && (
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" aria-hidden="true" />
                Ended {formatDate(project.endDate)}
              </span>
            )}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link text-sm"
                aria-label={"View GitHub repository for " + project.title}
              >
                <Github className="h-3 w-3" aria-hidden="true" />
                Code
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link text-sm"
                aria-label={"View live demo for " + project.title}
              >
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
                Demo
              </a>
            )}
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link text-sm"
                aria-label={"View project page for " + project.title}
              >
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
                Website
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

