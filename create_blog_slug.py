content = b'''import { notFound } from 'next/navigation'
import { Calendar, Clock, Tag, ArrowLeft, Twitter, Linkedin, Mail } from 'lucide-react'
import { getAllBlogPosts, getBlogPost } from '@/lib/content'
import { formatDate } from '@/lib/utils'
import Link from 'next/link'
import type { Metadata } from 'next'
import type { BlogPost } from '@/lib/types'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const posts = getAllBlogPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getBlogPost(slug)

  if (!post) {
    return { title: 'Post Not Found' }
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
      tags: post.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
    },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = await getBlogPost(slug)

  if (!post) {
    notFound()
  }

  const allPosts = getAllBlogPosts()
  const currentIndex = allPosts.findIndex(p => p.slug === slug)
  const prevPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null
  const nextPost = currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null

  return (
    <article className="py-12 lg:py-16">
      <div className="container max-w-3xl">
        <Link
          href="/blog"
          className="text-link inline-flex items-center gap-2 text-sm mb-8"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Blog
        </Link>

        <header className="mb-10">
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map((tag) => (
              <span key={tag} className="badge badge-outline text-sm">
                {tag}
              </span>
            ))}
          </div>

          <h1 className="text-display mb-6">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[var(--ink-3)]">
            <time dateTime={post.date} className="flex items-center gap-1">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              {formatDate(post.date)}
            </time>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" aria-hidden="true" />
              {post.readingTime}
            </span>
          </div>
        </header>

        <div className="prose mb-12" dangerouslySetInnerHTML={{ __html: post.content }} />

        <section className="border-t border-[var(--line)] pt-8" aria-labelledby="share-heading">
          <h2 id="share-heading" className="sr-only">Share this article</h2>
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-sm font-medium text-[var(--ink-3)]">Share:</span>
            <a
              href={"https://twitter.com/intent/tweet?text=" + encodeURIComponent(post.title) + "&url=" + encodeURIComponent("https://example.com/blog/" + slug)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--ink-3)] hover:text-[var(--accent)] transition-colors"
              aria-label="Share on Twitter"
            >
              <Twitter className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href={"https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent("https://example.com/blog/" + slug)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--ink-3)] hover:text-[var(--accent)] transition-colors"
              aria-label="Share on LinkedIn"
            >
              <Linkedin className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href={"mailto:?subject=" + encodeURIComponent(post.title) + "&body=" + encodeURIComponent("Check out this article: https://example.com/blog/" + slug)}
              className="text-[var(--ink-3)] hover:text-[var(--accent)] transition-colors"
              aria-label="Share via Email"
            >
              <Mail className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </section>

        <nav className="mt-12 pt-8 border-t border-[var(--line)]" aria-label="Blog post navigation">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {prevPost && (
              <Link
                href="/blog/" + prevPost.slug
                className="p-4 rounded-[var(--radius)] bg-[var(--base-alt)] border border-[var(--line)] hover:border-[var(--accent)]/50 transition-colors group"
              >
                <div className="flex items-center gap-2 text-sm text-[var(--accent)] mb-1">
                  <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" aria-hidden="true" />
                  <span>Previous</span>
                </div>
                <p className="font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors line-clamp-1">
                  {prevPost.title}
                </p>
              </Link>
            )}
            {nextPost && (
              <Link
                href="/blog/" + nextPost.slug
                className="p-4 rounded-[var(--radius)] bg-[var(--base-alt)] border border-[var(--line)] hover:border-[var(--accent)]/50 transition-colors group"
              >
                <div className="flex items-center justify-end gap-2 text-sm text-[var(--accent)] mb-1">
                  <span>Next</span>
                  <ArrowLeft className="h-4 w-4 rotate-180 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </div>
                <p className="font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors line-clamp-1 text-right">
                  {nextPost.title}
                </p>
              </Link>
            )}
          </div>
        </nav>
      </div>
    </article>
  )
}
'''

# Create the directory
import os
os.makedirs('src/app/blog/[slug]', exist_ok=True)

# Write the file with explicit UTF-8 encoding and LF line endings
with open('src/app/blog/[slug]/page.tsx', 'wb') as f:
    f.write(content)

print("Created blog slug page with LF line endings")