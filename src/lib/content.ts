import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import html from 'remark-html'
import type { Publication, Project, BlogPost } from './types'

const publicationsDirectory = path.join(process.cwd(), 'src/content/publications')
const projectsDirectory = path.join(process.cwd(), 'src/content/projects')
const blogDirectory = path.join(process.cwd(), 'src/content/blog')

function getFileContents(directory: string) {
  if (!fs.existsSync(directory)) {
    return []
  }
  return fs.readdirSync(directory).filter((file) => file.endsWith('.md') || file.endsWith('.mdx'))
}

export function getAllPublications(): Publication[] {
  const files = getFileContents(publicationsDirectory)
  const publications = files.map((filename) => {
    const fullPath = path.join(publicationsDirectory, filename)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data, content } = matter(fileContents)
    const slug = filename.replace(/\.mdx?$/, '')
    return {
      slug,
      ...data,
      abstract: content,
    } as Publication
  })
  return publications.sort((a, b) => b.year - a.year)
}

export function getAllProjects(): Project[] {
  const files = getFileContents(projectsDirectory)
  const projects = files.map((filename) => {
    const fullPath = path.join(projectsDirectory, filename)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data, content } = matter(fileContents)
    const slug = filename.replace(/\.mdx?$/, '')
    return {
      slug,
      ...data,
      longDescription: content,
    } as Project
  })
  return projects.sort((a, b) => {
    const dateA = new Date(a.startDate).getTime()
    const dateB = new Date(b.startDate).getTime()
    return dateB - dateA
  })
}

export function getAllBlogPosts(): BlogPost[] {
  const files = getFileContents(blogDirectory)
  const posts = files.map((filename) => {
    const fullPath = path.join(blogDirectory, filename)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data, content } = matter(fileContents)
    const slug = filename.replace(/\.mdx?$/, '')
    return {
      slug,
      ...data,
      content,
    } as BlogPost
  })
  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export async function getPublication(slug: string): Promise<Publication | null> {
  const fullPath = path.join(publicationsDirectory, `${slug}.md`)
  if (!fs.existsSync(fullPath)) {
    const fullPathMdx = path.join(publicationsDirectory, `${slug}.mdx`)
    if (!fs.existsSync(fullPathMdx)) return null
  }
  const fileContents = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(fileContents)
  const processedContent = await remark().use(html).process(content)
  return {
    slug,
    ...data,
    abstract: processedContent.toString(),
  } as Publication
}

export async function getProject(slug: string): Promise<Project | null> {
  const fullPath = path.join(projectsDirectory, `${slug}.md`)
  if (!fs.existsSync(fullPath)) {
    const fullPathMdx = path.join(projectsDirectory, `${slug}.mdx`)
    if (!fs.existsSync(fullPathMdx)) return null
  }
  const fileContents = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(fileContents)
  const processedContent = await remark().use(html).process(content)
  return {
    slug,
    ...data,
    longDescription: processedContent.toString(),
  } as Project
}

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  const fullPath = path.join(blogDirectory, `${slug}.md`)
  if (!fs.existsSync(fullPath)) {
    const fullPathMdx = path.join(blogDirectory, `${slug}.mdx`)
    if (!fs.existsSync(fullPathMdx)) return null
  }
  const fileContents = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(fileContents)
  const processedContent = await remark().use(html).process(content)
  return {
    slug,
    ...data,
    content: processedContent.toString(),
  } as BlogPost
}