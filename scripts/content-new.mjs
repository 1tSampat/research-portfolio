#!/usr/bin/env node
/**
 * Content scaffolding script
 * Usage: npm run content:new <type> [slug]
 * Types: publication, project, blog
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const PROJECT_ROOT = path.resolve(__dirname, '..')
const CONTENT_DIR = path.join(PROJECT_ROOT, 'src', 'content')

const templates = {
  publication: (slug) => ---
title: "Your Paper Title"
authors: ["Y Sampat Kumar", "Co-Author Name"]
venue: "Journal/Conference Name"
year: 
doi: "10.xxxx/xxxxxx"
url: "https://example.com/paper"
pdfUrl: "/papers/.pdf"
tags: ["Strong-Field Physics", "COLTRIMS", "Molecular Dynamics"]
featured: false
---

Your abstract goes here. Describe the key findings, methodology, and significance of your work.
,

  project: (slug) => ---
title: "Your Project Title"
description: "Short description for cards and listings"
technologies: ["Python", "C++", "ROOT", "Git"]
url: "https://example.com/project"
githubUrl: "https://github.com/yourusername/"
demoUrl: "https://demo.example.com"
image: "/projects/.png"
featured: false
startDate: ""
endDate: ""
status: "active"
---

## Overview

Detailed description of your project. What problem does it solve? What are the key features?

## Key Features

- Feature 1
- Feature 2
- Feature 3

## Technical Details

Implementation details, architecture, algorithms used.

## Results / Performance

| Metric | Value |
|--------|-------|
| Accuracy | XX% |
| Speed | XX ms |

## Lessons Learned

What did you learn? What would you do differently?
,

  blog: (slug) => ---
title: "Your Article Title"
date: ""
excerpt: "A compelling 1-2 sentence summary that appears in listings and previews"
tags: ["Strong-Field Physics", "Research", "Tutorial"]
readingTime: "10 min read"
featured: false
---

## Introduction

Start with a hook. What will the reader learn?

## Background

Provide necessary context.

## Main Content

### Section 1

Your content here.

### Section 2

More content.

## Conclusion

Summarize key takeaways.

## References

1. Reference 1
2. Reference 2
,
}

function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function main() {
  const args = process.argv.slice(2)
  
  if (args.length === 0 || args[0] === '--help' || args[0] === '-h') {
    console.log(
Usage: npm run content:new <type> [slug]

Types:
  publication  - Create a new publication
  project      - Create a new project
  blog         - Create a new blog post

Examples:
  npm run content:new publication "efficient-vit"
  npm run content:new project "medical-ai-toolkit"
  npm run content:new blog "reproducible-research"

If slug is not provided, it will be generated from the title you enter.
)
    process.exit(0)
  }

  const type = args[0]
  if (!templates[type]) {
    console.error(Unknown type: )
    console.error(Available types: )
    process.exit(1)
  }

  const contentDir = path.join(CONTENT_DIR, type + 's')
  if (!fs.existsSync(contentDir)) {
    fs.mkdirSync(contentDir, { recursive: true })
  }

  let slug = args[1]
  if (!slug) {
    const title = type.charAt(0).toUpperCase() + type.slice(1) + ' Title'
    slug = slugify(title)
  }

  const filePath = path.join(contentDir, ${slug}.md)
  
  if (fs.existsSync(filePath)) {
    console.error(File already exists: )
    process.exit(1)
  }

  const content = templates[type](slug)
  fs.writeFileSync(filePath, content)
  
  console.log(Created: )
  console.log(Edit the file to add your  content.)
}

main()