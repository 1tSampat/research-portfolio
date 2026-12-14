import { Calendar, Clock, Tag, ArrowRight } from 'lucide-react'
import { getAllBlogPosts } from '@/lib/content'
import { formatDate } from '@/lib/utils'
import type { BlogPost } from '@/lib/types'
import Link from 'next/link'

export const metadata = {
  title: 'Blog',
  description: 'Thoughts on research, physics, and academia.',
}

export default function BlogPage() {
  const posts = getAllBlogPosts()

  const featured = posts.filter(p => p.featured)
  const regular = posts.filter(p => !p.featured)

  const allTags = [...new Set(posts.flatMap(p => p.tags))].sort()

  return (
    <div className="py-12 lg:py-16">
      <div className="container">
        <header className="mb-12">
          <h1 className="text-h1 mb-4">
            Blog
          </h1>
          <p className="text-lead max-w-2xl">
            Thoughts on strong-field physics, research methodology, and academic life.
            {posts.length} articles and counting.
          </p>
        </header>

        <div className="tag-filter" role="group" aria-label="Filter by topic">
          <button aria-pressed="true">All</button>
          {allTags.map((tag) => (
            <button key={tag} aria-pressed="false">{tag}</button>
          ))}
        </div>

        {featured.length > 0 && (
          <section className="mb-12" aria-labelledby="featured-posts-heading">
            <h2 id="featured-posts-heading" className="text-h2 mb-6 flex items-center gap-2">
              <span className="text-[var(--accent)]" aria-hidden="true">★</span>
              Featured Articles
            </h2>
            <div className="grid-auto-fit">
              {featured.map((post) => (
                <BlogPostCard key={post.slug} post={post} featured />
              ))}
            </div>
          </section>
        )}

        <section aria-labelledby="all-posts-heading">
          <h2 id="all-posts-heading" className="text-h2 mb-6">
            All Articles
          </h2>

          {regular.length === 0 && featured.length === 0 && (
            <div className="empty-state">
              <Calendar className="empty-state-icon h-16 w-16" aria-hidden="true" />
              <h3 className="empty-state-title">No Articles Yet</h3>
              <p className="empty-state-description">
                Write your first article by creating a markdown file in 
                <code className="text-[var(--accent)]">src/content/blog/</code>.
                Include title, date, excerpt, tags, and reading time.
              </p>
            </div>
          )}

          {Object.entries(
            regular.reduce((acc, post) => {
              const year = new Date(post.date).getFullYear().toString()
              if (!acc[year]) acc[year] = []
              acc[year].push(post)
              return acc
            }, {} as Record<string, BlogPost[]>)
          ).sort(([yearA], [yearB]) => parseInt(yearB) - parseInt(yearA)).map(([year, posts]) => (
            <div key={year} className="mb-12">
              <h3 className="text-h3 mb-4 pb-2 border-b border-[var(--line)]">
                {year} ({posts.length} articles)
              </h3>
              <div className="grid-auto-fit">
                {posts.map((post) => (
                  <BlogPostCard key={post.slug} post={post} />
                ))}
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  )
}

function BlogPostCard({ post, featured = false }: { post: BlogPost; featured?: boolean }) {
  return (
    <article>
      <div className={`card card-interactive ${featured ? 'ring-2 ring-[var(--accent)]/20' : ''}`}>
        <div className="card-header">
          <div className="flex items-center gap-2 text-sm text-[var(--ink-3)] mb-3">
            <time dateTime={post.date} className="flex items-center gap-1">
              <Calendar className="h-3 w-3" aria-hidden="true" />
              {formatDate(post.date)}
            </time>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" aria-hidden="true" />
              {post.readingTime}
            </span>
          </div>
          <h3 className="text-h4">
            <Link href={"/blog/post/" + post.slug} className="hover:text-[var(--accent)] transition-colors">
              {post.title}
            </Link>
          </h3>
        </div>
        <div className="card-body">
          <p className="text-body text-[var(--ink-2)] line-clamp-3">{post.excerpt}</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {post.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="badge badge-outline text-xs flex items-center gap-1">
                <Tag className="h-2.5 w-2.5" aria-hidden="true" />
                {tag}
              </span>
            ))}
            {post.tags.length > 3 && (
              <span className="badge badge-secondary text-xs">
                +{post.tags.length - 3} more
              </span>
            )}
          </div>

          <Link
            href={"/blog/post/" + post.slug}
            className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[var(--accent)] hover:underline group"
          >
            Read more
            <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  )
}









