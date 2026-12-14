# Y Sampat Kumar — Research Portfolio

A modern, accessible research portfolio built with Next.js 14, TypeScript, and Tailwind CSS. Designed with the **Technical Broadsheet** aesthetic — newspaper density meets terminal precision.

**Live:** https://yourusername.github.io/research-portfolio

## Features

- **Technical Broadsheet Design** — Authoritative, information-dense, mono + serif typography
- **Content-driven** — All content in Markdown with YAML frontmatter
- **Static Export** — Deploys to GitHub Pages with zero server costs
- **Accessible** — WCAG AA compliant, semantic HTML, proper focus management
- **Dark Mode** — System-aware with manual toggle
- **Content Scripts** — Scaffold and validate content from CLI

## Quick Start

`ash
# Install dependencies
npm install

# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run start

# Validate all content
npm run content:validate

# Create new content
npm run content:new publication "my-paper-title"
npm run content:new project "my-tool"
npm run content:new blog "my-article"
`

## Project Structure

`
research-portfolio/
├── content.config.ts              # Single source of truth for identity/links
├── content/
│   ├── publications/              # .md files for papers
│   ├── projects/                  # .md files for projects
│   └── blog/                      # .md files for articles
├── src/
│   ├── app/                       # Next.js App Router pages
│   ├── components/                # React components
│   ├── lib/                       # Utilities & content loading
│   └── styles/
│       └── tokens.css             # Design tokens (CSS custom properties)
├── scripts/
│   ├── content-new.mjs            # Scaffold new content
│   └── content-validate.mjs       # Validate frontmatter
├── .github/workflows/deploy.yml   # GitHub Pages deployment
├── next.config.js                 # Static export config
└── tailwind.config.js             # Minimal Tailwind config
`

## Content Management

### Adding Publications

`ash
npm run content:new publication "ionization-dynamics-h2"
`

Creates src/content/publications/ionization-dynamics-h2.md:

`yaml
---
title: "Ionization Dynamics of H₂ in Intense Laser Fields"
authors: ["Y Sampat Kumar", "Co-Author Name"]
venue: "Physical Review Letters"
year: 2024
doi: "10.1103/PhysRevLett.xxx.xxxx"
url: "https://journals.aps.org/prl/abstract/..."
pdfUrl: "/papers/ionization-dynamics-h2.pdf"
tags: ["Strong-Field Physics", "COLTRIMS", "Hydrogen", "Ionization"]
featured: true
---

Your abstract here...
`

### Adding Projects

`ash
npm run content:new project "coltrips-analysis-toolkit"
`

### Adding Blog Posts

`ash
npm run content:new blog "understanding-coulomb-explosion"
`

### Validating Content

`ash
npm run content:validate
`

Checks all frontmatter for required fields and valid values.

## Identity Configuration

Edit content.config.ts to update:
- Name, title, institution
- Bio and tagline
- Email addresses
- Social links (GitHub, LinkedIn, Twitter, Scholar, ORCID)
- Site metadata

## Deployment to GitHub Pages

### 1. Create GitHub Repository

`ash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/research-portfolio.git
git push -u origin main
`

### 2. Enable GitHub Pages

1. Go to repository **Settings → Pages**
2. Source: **GitHub Actions**
3. The workflow will auto-deploy on push to main

### 3. Update Configuration

In content.config.ts:
`	ypescript
siteUrl: 'https://yourusername.github.io/research-portfolio',
`

In 
ext.config.js (if using project subpath):
`javascript
// For https://username.github.io/repo-name/
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
  basePath: '/research-portfolio',  // Add this line
  assetPrefix: '/research-portfolio/',  // Add this line
}
`

### 4. Custom Domain (Optional)

1. Add CNAME file to public/ with your domain
2. Configure DNS: CNAME → yourusername.github.io
3. Enable **Enforce HTTPS** in Pages settings

## Design System

The design uses **CSS Custom Properties** in src/styles/tokens.css:

- **Type Scale**: Perfect fourth (1.333) — Playfair Display + JetBrains Mono
- **Space Scale**: 4px base unit with harmonious multiples
- **Colors**: Warm newsprint base, near-black ink, academic red accent
- **Radius**: 0 (sharp corners)
- **Shadows**: None — rules and space only
- **Motion**: Minimal, instant state changes

All components use these tokens — no arbitrary values.

## Accessibility

- Semantic HTML5 landmarks (<main>, <nav>, <header>, <footer>)
- Proper heading hierarchy (h1 → h2 → h3)
- Focus-visible styles on all interactive elements
- Skip-to-content link
- ARIA labels on icon-only buttons
- Sufficient contrast in both themes
- prefers-reduced-motion respected

## Performance

- Static export (no server needed)
- Optimized fonts with ont-display: swap
- No layout shift (CLS = 0)
- Minimal JavaScript (React Server Components)
- Compressed images (add to public/)

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + CSS Custom Properties
- **Fonts**: Playfair Display + JetBrains Mono (via 
ext/font)
- **Icons**: Lucide React
- **Forms**: React Hook Form ready (add as needed)
- **Toasts**: Sonner
- **Deployment**: GitHub Actions → GitHub Pages

## License

MIT License — feel free to use as a template for your own portfolio.

## Acknowledgments

- Design inspired by Technical Broadsheet aesthetic
- Built with [Next.js](https://nextjs.org), [Tailwind CSS](https://tailwindcss.com), [Lucide](https://lucide.dev)
"