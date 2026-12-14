import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import remarkHtml from 'remark-html'

// Build all static pages
async function buildStatic() {
  const cwd = process.cwd()
  const blogDir = path.join(cwd, 'src/content/blog')
  const outDir = path.join(cwd, 'out')

  // Get all blog posts
  function getAllBlogPosts() {
    if (!fs.existsSync(blogDir)) return []
    return fs.readdirSync(blogDir)
      .filter(f => f.endsWith('.md') || f.endsWith('.mdx'))
      .map(filename => {
        const fullPath = path.join(blogDir, filename)
        const fileContent = fs.readFileSync(fullPath, 'utf8')
        const { data, content } = matter(fileContent)
        const slug = filename.replace(/\.mdx?$/, '')
        return { slug, ...data, content }
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }

  const posts = getAllBlogPosts()
  if (posts.length === 0) {
    console.log('No blog posts found')
    return
  }

  // Ensure out directory exists
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true })
  }

  // Build blog post pages
  const blogPostDir = path.join(outDir, 'blog', 'post')
  if (!fs.existsSync(blogPostDir)) {
    fs.mkdirSync(blogPostDir, { recursive: true })
  }

  function formatDate(dateStr) {
    const d = new Date(dateStr)
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
  }

  for (const post of posts) {
    const processedContent = await remark().use(remarkHtml).process(post.content)
    const contentHtml = processedContent.toString()

    const currentIndex = posts.findIndex(p => p.slug === post.slug)
    const prevPost = currentIndex > 0 ? posts[currentIndex - 1] : null
    const nextPost = currentIndex < posts.length - 1 ? posts[currentIndex + 1] : null

    const tagsHtml = post.tags.map(tag => `<span class="badge badge-outline text-sm">${tag}</span>`).join('')

    const prevHtml = prevPost ? `
      <a href="/blog/post/${prevPost.slug}/" class="p-4 rounded-[var(--radius)] bg-[var(--base-alt)] border border-[var(--line)] hover:border-[var(--accent)]/50 transition-colors group">
        <div class="flex items-center gap-2 text-sm text-[var(--accent)] mb-1">
          <svg class="h-4 w-4 group-hover:-translate-x-1 transition-transform" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
          <span>Previous</span>
        </div>
        <p class="font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors line-clamp-1">${prevPost.title}</p>
      </a>
    ` : ''

    const nextHtml = nextPost ? `
      <a href="/blog/post/${nextPost.slug}/" class="p-4 rounded-[var(--radius)] bg-[var(--base-alt)] border border-[var(--line)] hover:border-[var(--accent)]/50 transition-colors group">
        <div class="flex items-center justify-end gap-2 text-sm text-[var(--accent)] mb-1">
          <span>Next</span>
          <svg class="h-4 w-4 rotate-180 group-hover:translate-x-1 transition-transform" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
        </div>
        <p class="font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors line-clamp-1 text-right">${nextPost.title}</p>
      </a>
    ` : ''

    const postHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${post.title} | Y Sampat Kumar</title>
  <meta name="description" content="${post.excerpt}">
  <link rel="stylesheet" href="/styles.css">
</head>
<body>
  <article class="py-12 lg:py-16">
    <div class="container max-w-3xl">
      <a href="/blog" class="text-link inline-flex items-center gap-2 text-sm mb-8">
        <svg class="h-4 w-4" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
        Back to Blog
      </a>
      <header class="mb-10">
        <div class="flex flex-wrap gap-2 mb-4">
          ${tagsHtml}
        </div>
        <h1 class="text-display mb-6">${post.title}</h1>
        <div class="flex flex-wrap items-center gap-6 text-sm text-[var(--ink-3)]">
          <time dateTime="${post.date}" class="flex items-center gap-1">
            <svg class="h-4 w-4" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
            ${formatDate(post.date)}
          </time>
          <span class="flex items-center gap-1">
            <svg class="h-4 w-4" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            ${post.readingTime}
          </span>
        </div>
      </header>
      <div class="prose mb-12">${contentHtml}</div>
      <section class="border-t border-[var(--line)] pt-8" aria-labelledby="share-heading">
        <h2 id="share-heading" class="sr-only">Share this article</h2>
        <div class="flex flex-wrap items-center gap-4">
          <span class="text-sm font-medium text-[var(--ink-3)]">Share:</span>
          <a href="https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent("https://example.com/blog/post/" + post.slug)}" target="_blank" rel="noopener noreferrer" class="text-[var(--ink-3)] hover:text-[var(--accent)] transition-colors" aria-label="Share on Twitter">
            <svg class="h-5 w-5" aria-hidden="true" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg>
          </a>
          <a href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent("https://example.com/blog/post/" + post.slug)}" target="_blank" rel="noopener noreferrer" class="text-[var(--ink-3)] hover:text-[var(--accent)] transition-colors" aria-label="Share on LinkedIn">
            <svg class="h-5 w-5" aria-hidden="true" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.065 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
          </a>
          <a href="mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent("Check out this article: https://example.com/blog/post/" + post.slug)}" class="text-[var(--ink-3)] hover:text-[var(--accent)] transition-colors" aria-label="Share via Email">
            <svg class="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
          </a>
        </div>
      </section>
      <nav class="mt-12 pt-8 border-t border-[var(--line)]" aria-label="Blog post navigation">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${prevHtml}
          ${nextHtml}
        </div>
      </nav>
    </div>
  </article>
</body>
</html>`

    const postDir = path.join(blogPostDir, post.slug)
    if (!fs.existsSync(postDir)) {
      fs.mkdirSync(postDir, { recursive: true })
    }
    fs.writeFileSync(path.join(postDir, 'index.html'), postHtml)
    console.log(`Generated: /blog/post/${post.slug}/`)
  }

  console.log(`Generated ${posts.length} blog post pages`)
}

function formatDate(dateStr) {
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

buildStatic().catch(console.error)