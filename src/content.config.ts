/**
 * Single source of truth for site identity, metadata, and links.
 * Edit this file to update your name, title, bio, and social links across the entire site.
 */

export const siteConfig = {
  // Identity
  name: 'Y Sampat Kumar',
  title: 'Masters Student',
  institution: 'IISER Bhopal',
  location: 'Bhopal, India',

  // Hero / About
  bio: 'I am pursuing my Masters degree from IISER Bhopal, India and currently working on the ionization and dissociation dynamics of atomic and molecular species under the action of intense laser fields. By combining strong field induced coulomb explosion imaging with high resolution detection techniques such as COLTRIMS, I am currently working on making a comprehensive study of simple diatomic homonuclear molecules and aim to extend this study to simple hydrocarbons.',

  // Short tagline for hero
  tagline: 'Strong-Field Physics  COLTRIMS  Molecular Dynamics',

  // Contact
  email: 'sampat04kumar@gmail.com',
  emailAlt: 'sampat22@iiserb.ac.in',

  // Social / Profile Links (update with your actual URLs)
  links: {
    github: 'https://github.com/yourusername',
    linkedin: 'https://linkedin.com/in/yourusername',
    twitter: 'https://x.com/yourusername',
    scholar: 'https://scholar.google.com/citations?user=yourid',
    orcid: 'https://orcid.org/0000-0000-0000-0000',
    website: 'https://yourwebsite.com',
  },

  // Site metadata
  siteUrl: 'https://yourusername.github.io/research-portfolio',
  siteName: 'Y Sampat Kumar | Research Portfolio',
  description: 'Research portfolio of Y Sampat Kumar, Masters Student at IISER Bhopal. Focused on strong-field physics, COLTRIMS, and molecular ionization dynamics.',

  // Navigation
  navItems: [
    { name: 'Home', href: '/' },
    { name: 'Publications', href: '/publications' },
    { name: 'Projects', href: '/projects' },
    { name: 'Blog', href: '/blog' },
    { name: 'CV', href: '/cv' },
    { name: 'Contact', href: '/contact' },
  ],

  // Featured content limits
  featuredLimits: {
    publications: 3,
    projects: 3,
    blogPosts: 3,
  },
} as const;

export type SiteConfig = typeof siteConfig;
