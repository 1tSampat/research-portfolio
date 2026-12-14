export interface Publication {
  slug: string
  title: string
  authors: string[]
  venue: string
  year: number
  doi?: string
  url?: string
  pdfUrl?: string
  abstract: string
  tags: string[]
  featured?: boolean
}

export interface Project {
  slug: string
  title: string
  description: string
  longDescription?: string
  technologies: string[]
  url?: string
  githubUrl?: string
  demoUrl?: string
  image?: string
  featured?: boolean
  startDate: string
  endDate?: string
  status: 'active' | 'completed' | 'archived'
}

export interface BlogPost {
  slug: string
  title: string
  date: string
  excerpt: string
  content: string
  tags: string[]
  readingTime: string
  featured?: boolean
}

export interface Experience {
  id: string
  role: string
  organization: string
  location: string
  startDate: string
  endDate?: string
  current: boolean
  description: string[]
  technologies?: string[]
}

export interface Education {
  id: string
  degree: string
  field: string
  institution: string
  location: string
  startDate: string
  endDate: string
  honors?: string[]
  thesis?: string
}

export interface Skill {
  category: string
  items: string[]
}

export interface SocialLink {
  label: string
  url: string
  icon: string
}