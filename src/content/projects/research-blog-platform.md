---
title: "Research Blog Platform"
description: "Static site generator optimized for academic blogging with LaTeX, citations, and interactive visualizations"
technologies: ["TypeScript", "Next.js", "MDX", "KaTeX", "Mermaid", "Tailwind CSS"]
url: "https://github.com/username/research-blog"
githubUrl: "https://github.com/username/research-blog"
demoUrl: "https://research-blog.demo.example.com"
image: "/projects/research-blog.png"
featured: false
startDate: "2024-01-10"
status: "active"
---

A modern static site generator designed specifically for researchers and academics who want to share technical content with beautiful typesetting and interactive elements.

## Motivation

Existing blogging platforms lack first-class support for academic writing: LaTeX equations, BibTeX citations, interactive code notebooks, and reproducible computational narratives.

## Features

- **LaTeX Support**: Full KaTeX rendering with custom macros and theorem environments
- **Citation Management**: BibTeX parsing with CSL styles (APA, IEEE, ACM, etc.)
- **Interactive Visualizations**: Native Mermaid diagrams, Plotly charts, and Observable notebooks
- **Code Execution**: WebAssembly-powered Python (Pyodide) and JavaScript runtimes
- **Version Control**: Git-backed content with automatic DOI minting via DataCite
- **Accessibility**: WCAG 2.1 AA compliant, semantic HTML, dark mode support

## Technical Stack

- **Framework**: Next.js 14 with App Router and React Server Components
- **Content**: MDX with custom remark/rehype plugins for academic features
- **Styling**: Tailwind CSS with custom design system for academic typography
- **Deployment**: Vercel/Netlify with edge functions for dynamic features

## Current Status

Alpha release with core features implemented. Actively seeking beta testers from the academic community. Documentation and migration guides in progress.

## Roadmap

- [ ] Zotero/Mendeley integration for reference management
- [ ] Collaborative editing with conflict resolution
- [ ] Automated social media card generation
- [ ] Multi-language support with i18n routing