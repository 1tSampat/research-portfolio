import { FileText, ExternalLink, Download, Calendar, Award } from 'lucide-react'
import { getAllPublications } from '@/lib/content'
import { formatDate } from '@/lib/utils'
import type { Publication } from '@/lib/types'
import Link from 'next/link'

export const metadata = {
  title: 'Publications',
  description: 'Peer-reviewed publications, preprints, and conference papers.',
}

export default function PublicationsPage() {
  const publications = getAllPublications()

  const featured = publications.filter(p => p.featured)
  const regular = publications.filter(p => !p.featured)

  const allTags = [...new Set(publications.flatMap(p => p.tags))].sort()

  return (
    <div className="py-12 lg:py-16">
      <div className="container">
        <header className="mb-12">
          <h1 className="text-h1 mb-4">
            Publications
          </h1>
          <p className="text-lead max-w-2xl">
            Peer-reviewed papers, conference proceedings, and preprints.
            {publications.length} total publications across strong-field physics, molecular dynamics, and computational methods.
          </p>
        </header>

        {/* Filter Tags */}
        <div className="tag-filter" role="group" aria-label="Filter by research area">
          <button aria-pressed="true">All</button>
          {allTags.map((tag) => (
            <button key={tag} aria-pressed="false">{tag}</button>
          ))}
        </div>

        {/* Featured Publications */}
        {featured.length > 0 && (
          <section className="mb-16" aria-labelledby="featured-heading">
            <h2 id="featured-heading" className="text-h2 mb-6 flex items-center gap-2">
              <Award className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
              Featured Publications
            </h2>
            <div className="grid-auto-fit">
              {featured.map((pub) => (
                <PublicationCard key={pub.slug} publication={pub} />
              ))}
            </div>
          </section>
        )}

        {/* All Publications by Year */}
        <section aria-labelledby="all-publications-heading">
          <h2 id="all-publications-heading" className="text-h2 mb-6">
            All Publications
          </h2>

          {regular.length === 0 && (
            <div className="empty-state">
              <FileText className="empty-state-icon h-16 w-16" aria-hidden="true" />
              <h3 className="empty-state-title">No Publications Yet</h3>
              <p className="empty-state-description">
                Add your publications by creating markdown files in 
                <code className="text-[var(--accent)]">src/content/publications/</code>.
                Each file should include title, authors, venue, year, tags, and abstract.
              </p>
            </div>
          )}

          {Object.entries(
            regular.reduce((acc, pub) => {
              const year = pub.year.toString()
              if (!acc[year]) acc[year] = []
              acc[year].push(pub)
              return acc
            }, {} as Record<string, Publication[]>)
          ).sort(([yearA], [yearB]) => parseInt(yearB) - parseInt(yearA)).map(([year, pubs]) => (
            <div key={year} className="mb-12">
              <h3 className="text-h3 mb-4 pb-2 border-b border-[var(--line)] flex items-center gap-2">
                <Calendar className="h-5 w-5 text-[var(--ink-3)]" aria-hidden="true" />
                {year} ({pubs.length} publications)
              </h3>
              <div className="grid-auto-fit">
                {pubs.map((pub) => (
                  <PublicationCard key={pub.slug} publication={pub} />
                ))}
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  )
}

function PublicationCard({ publication }: { publication: Publication }) {
  return (
    <article>
      <div className="card card-interactive marginalia">
        <div className="card-body">
          <span className="marginalia-label">{publication.year}</span>
          <div className="flex flex-wrap gap-2 mb-3">
            {publication.tags.slice(0, 4).map((tag) => (
              <span key={tag} className="badge badge-outline text-xs">{tag}</span>
            ))}
            {publication.tags.length > 4 && (
              <span className="badge badge-secondary text-xs">
                +{publication.tags.length - 4} more
              </span>
            )}
          </div>

          <h3 className="text-h4 leading-snug">
            <Link
              href={publication.url || "#" + publication.slug}
              target={publication.url ? '_blank' : undefined}
              rel={publication.url ? 'noopener noreferrer' : undefined}
              className="hover:text-[var(--accent)] transition-colors"
            >
              {publication.title}
            </Link>
          </h3>

          <p className="text-body text-[var(--ink-2)] mt-2 line-clamp-3">{publication.abstract}</p>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-[var(--ink-3)]">
            <span className="flex items-center gap-1">
              <span className="font-medium">{publication.authors.slice(0, 3).join(", ")}</span>
              {publication.authors.length > 3 && <span>et al.</span>}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" aria-hidden="true" />
              {publication.year}
            </span>
            <span className="flex items-center gap-1">
              <Award className="h-3 w-3" aria-hidden="true" />
              {publication.venue}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {publication.doi && (
              <a
                href={"https://doi.org/" + publication.doi}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link text-sm"
                aria-label={"View DOI for " + publication.title}
              >
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
                DOI
              </a>
            )}
            {publication.pdfUrl && (
              <a
                href={publication.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link text-sm"
                aria-label={"Download PDF for " + publication.title}
              >
                <Download className="h-3 w-3" aria-hidden="true" />
                PDF
              </a>
            )}
            {publication.url && !publication.doi && (
              <a
                href={publication.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link text-sm"
                aria-label={"View publication page for " + publication.title}
              >
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
                Link
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

