import Link from 'next/link'
import { ArrowRight, BookOpen, Code, FileText, Github, Award } from 'lucide-react'
import { getAllPublications } from '@/lib/content'
import { getAllProjects } from '@/lib/content'
import { getAllBlogPosts } from '@/lib/content'
import { siteConfig } from '@/content.config'

async function getFeaturedContent() {
  const publications = getAllPublications()
  const projects = getAllProjects()
  const blogPosts = getAllBlogPosts()

  return {
    featuredPublications: publications.filter(p => p.featured).slice(0, siteConfig.featuredLimits.publications),
    featuredProjects: projects.filter(p => p.featured).slice(0, siteConfig.featuredLimits.projects),
    latestPosts: blogPosts.slice(0, siteConfig.featuredLimits.blogPosts),
    stats: {
      publications: publications.length,
      projects: projects.length,
      posts: blogPosts.length,
    }
  }
}

const researchAreas = [
  { name: 'Strong-Field Physics', icon: Award, description: 'Ionization & dissociation dynamics in intense laser fields' },
  { name: 'COLTRIMS / Reaction Microscopy', icon: Code, description: 'High-resolution momentum imaging of molecular fragmentation' },
  { name: 'Molecular Dynamics', icon: BookOpen, description: 'Diatomic & hydrocarbon species under extreme conditions' },
  { name: 'Computational Methods', icon: Github, description: 'Simulation, data analysis, and visualization tools' },
]

export default async function HomePage() {
  const { featuredPublications, featuredProjects, latestPosts, stats } = await getFeaturedContent()

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="section pt-section-xl pb-section-lg border-b border-[var(--line)]">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <span className="badge badge-accent animate-fade-in mb-6 inline-flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-current"></span>
              </span>
              Currently seeking PhD positions & research collaborations
            </span>
            <h1 className="text-display mb-6">
              Advancing Understanding of
              <br />
              <span className="text-[var(--accent)]">Strong-Field Molecular Dynamics</span>
            </h1>
            <p className="text-lead mb-10 max-w-2xl mx-auto">
              Masters student at IISER Bhopal investigating ionization and dissociation dynamics of atomic and molecular species 
              under intense laser fields using COLTRIMS reaction microscopy.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/publications">
                <button className="btn btn-primary btn-lg">
                  View Publications
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </Link>
              <Link href="/projects">
                <button className="btn btn-outline btn-lg">
                  Explore Projects
                </button>
              </Link>
              <Link href="/contact">
                <button className="btn btn-ghost btn-lg">
                  Get in Touch
                </button>
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Publications', value: stats.publications, icon: FileText },
              { label: 'Projects', value: stats.projects, icon: Code },
              { label: 'Articles', value: stats.posts, icon: BookOpen },
              { label: 'Research Areas', value: researchAreas.length, icon: Award },
            ].map((stat) => (
              <div key={stat.label} className="stat-card">
                <div className="stat-icon mb-3">
                  <stat.icon className="h-7 w-7 text-[var(--accent)]" aria-hidden="true" />
                </div>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Research Areas */}
      <section className="section">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-h1 mb-4">Research Areas</h2>
            <p className="text-lead max-w-2xl mx-auto">
              My work spans experimental strong-field physics, reaction microscopy, and computational methods
              for understanding molecular dynamics in intense laser fields.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {researchAreas.map((area) => (
              <article key={area.name} className="card card-interactive">
                <div className="card-body">
                  <div className="h-12 w-12 border border-[var(--line)] flex items-center justify-center mb-4">
                    <area.icon className="h-6 w-6 text-[var(--accent)]" aria-hidden="true" />
                  </div>
                  <h3 className="text-h4 mb-2">{area.name}</h3>
                  <p className="text-body text-[var(--ink-2)]">{area.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Publications - Empty State */}
      <section className="section border-t border-[var(--line)]">
        <div className="container">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
            <div>
              <h2 className="text-h1 mb-2">Publications</h2>
              <p className="text-[var(--ink-2)]">Peer-reviewed papers and preprints</p>
            </div>
            <Link href="/publications">
              <button className="btn btn-ghost">
                View All
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </Link>
          </div>

          {featuredPublications.length > 0 ? (
            <div className="grid-auto-fit">
              {featuredPublications.map((pub) => (
                <article key={pub.slug} className="card card-interactive marginalia">
                  <div className="card-body">
                    <span className="marginalia-label">{pub.year}</span>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {pub.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="badge badge-outline text-xs">{tag}</span>
                      ))}
                    </div>
                    <h3 className="text-h4 group-hover:text-[var(--accent)] transition-colors">
                      <Link href={pub.url || "#" + pub.slug} target={pub.url ? '_blank' : undefined} rel={pub.url ? 'noopener noreferrer' : undefined}>
                        {pub.title}
                      </Link>
                    </h3>
                    <p className="text-body text-[var(--ink-2)] mt-2 line-clamp-3">{pub.abstract}</p>
                    <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-[var(--ink-3)]">
                      <span>{pub.venue}</span>
                      <span aria-hidden="true">·</span>
                      <span>{pub.year}</span>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {pub.doi && (
                        <a href={"https://doi.org/" + pub.doi} target="_blank" rel="noopener noreferrer" className="text-link text-sm flex items-center gap-1">
                          DOI
                        </a>
                      )}
                      {pub.pdfUrl && (
                        <a href={pub.pdfUrl} target="_blank" rel="noopener noreferrer" className="text-link text-sm flex items-center gap-1">
                          <FileText className="h-3 w-3" aria-hidden="true" /> PDF
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <FileText className="empty-state-icon h-16 w-16" aria-hidden="true" />
              <h3 className="empty-state-title">No Publications Yet</h3>
              <p className="empty-state-description">
                Publications will appear here once you add them. Create markdown files in 
                <code className="text-[var(--accent)]">src/content/publications/</code> 
                or use the content scaffolding script.
              </p>
              <Link href="/publications">
                <button className="btn btn-primary">Add Your First Publication</button>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Featured Projects - Empty State */}
      <section className="section border-t border-[var(--line)]">
        <div className="container">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
            <div>
              <h2 className="text-h1 mb-2">Projects</h2>
              <p className="text-[var(--ink-2)]">Open-source tools and research implementations</p>
            </div>
            <Link href="/projects">
              <button className="btn btn-ghost">
                View All
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </Link>
          </div>

          {featuredProjects.length > 0 ? (
            <div className="grid-auto-fit">
              {featuredProjects.map((project) => (
                <article key={project.slug} className="card card-interactive">
                  <div className="card-body">
                    <div className="flex flex-wrap gap-2 mb-3">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span key={tech} className="badge badge-secondary text-xs">{tech}</span>
                      ))}
                    </div>
                    <h3 className="text-h4 group-hover:text-[var(--accent)] transition-colors">{project.title}</h3>
                    <p className="text-body text-[var(--ink-2)] mt-2 line-clamp-2">{project.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.githubUrl && (
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-link text-sm flex items-center gap-1">
                          <Github className="h-3 w-3" aria-hidden="true" /> Code
                        </a>
                      )}
                      {project.demoUrl && (
                        <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="text-link text-sm flex items-center gap-1">
                          <ArrowRight className="h-3 w-3" aria-hidden="true" /> Demo
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Code className="empty-state-icon h-16 w-16" aria-hidden="true" />
              <h3 className="empty-state-title">No Projects Yet</h3>
              <p className="empty-state-description">
                Projects will appear here once you add them. Create markdown files in 
                <code className="text-[var(--accent)]">src/content/projects/</code>.
              </p>
              <Link href="/projects">
                <button className="btn btn-primary">Add Your First Project</button>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Latest Blog Posts - Empty State */}
      <section className="section border-t border-[var(--line)]">
        <div className="container">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
            <div>
              <h2 className="text-h1 mb-2">Latest Articles</h2>
              <p className="text-[var(--ink-2)]">Thoughts on research, physics, and academia</p>
            </div>
            <Link href="/blog">
              <button className="btn btn-ghost">
                Read More
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </Link>
          </div>

          {latestPosts.length > 0 ? (
            <div className="grid-auto-fit">
              {latestPosts.map((post) => (
                <article key={post.slug} className="card card-interactive">
                  <div className="card-body">
                    <div className="flex items-center gap-2 text-sm text-[var(--ink-3)] mb-3">
                      <time dateTime={post.date} className="flex items-center gap-1">
                        <span className="font-ui">{new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</span>
                      </time>
                      <span aria-hidden="true">·</span>
                      <span>{post.readingTime}</span>
                    </div>
                    <h3 className="text-h4 group-hover:text-[var(--accent)] transition-colors">
                      <Link href={"/blog/post/" + post.slug}>{post.title}</Link>
                    </h3>
                    <p className="text-body text-[var(--ink-2)] mt-2 line-clamp-3">{post.excerpt}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {post.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="badge badge-outline text-xs">{tag}</span>
                      ))}
                    </div>
                    <Link href={"/blog/post/" + post.slug} className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[var(--accent)] hover:underline group">
                      Read more
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <BookOpen className="empty-state-icon h-16 w-16" aria-hidden="true" />
              <h3 className="empty-state-title">No Articles Yet</h3>
              <p className="empty-state-description">
                Blog posts will appear here once you add them. Create markdown files in 
                <code className="text-[var(--accent)]">src/content/blog/</code>.
              </p>
              <Link href="/blog">
                <button className="btn btn-primary">Write Your First Article</button>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-[var(--base-alt)]">
        <div className="container max-w-3xl text-center">
          <h2 className="text-h1 mb-4">Interested in Collaborating?</h2>
          <p className="text-lead mb-8">
            I'm always open to discussing research opportunities, PhD positions, collaborations, 
            or just chatting about strong-field physics and molecular dynamics.
          </p>
          <Link href="/contact">
            <button className="btn btn-accent btn-lg">
              Get in Touch
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </Link>
        </div>
      </section>
    </div>
  )
}









