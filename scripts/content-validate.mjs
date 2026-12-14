#!/usr/bin/env node
/**
 * Content validation script
 * Validates frontmatter for all content files
 * Usage: npm run content:validate
 */

import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const PROJECT_ROOT = path.resolve(__dirname, '..')
const CONTENT_DIR = path.join(PROJECT_ROOT, 'src', 'content')

const requiredFields = {
  publication: ['title', 'authors', 'venue', 'year', 'tags'],
  project: ['title', 'description', 'technologies', 'startDate', 'status'],
  blog: ['title', 'date', 'excerpt', 'tags', 'readingTime'],
}

const validStatuses = ['active', 'completed', 'archived']

function validateFile(filePath, type) {
  const errors = []
  const warnings = []
  
  try {
    const fileContent = fs.readFileSync(filePath, 'utf-8')
    const { data } = matter(fileContent)
    
    // Check required fields
    for (const field of requiredFields[type]) {
      if (!data[field]) {
        errors.push(Missing required field: )
      }
    }
    
    // Type-specific validations
    if (type === 'publication') {
      if (data.authors && !Array.isArray(data.authors)) {
        errors.push('authors must be an array')
      }
      if (data.year && (typeof data.year !== 'number' || data.year < 1900 || data.year > new Date().getFullYear() + 1)) {
        errors.push('year must be a valid year')
      }
      if (data.tags && !Array.isArray(data.tags)) {
        errors.push('tags must be an array')
      }
      if (data.featured !== undefined && typeof data.featured !== 'boolean') {
        errors.push('featured must be a boolean')
      }
    }
    
    if (type === 'project') {
      if (data.technologies && !Array.isArray(data.technologies)) {
        errors.push('technologies must be an array')
      }
      if (data.status && !validStatuses.includes(data.status)) {
        errors.push(status must be one of: )
      }
      // Validate dates
      if (data.startDate && isNaN(Date.parse(data.startDate))) {
        errors.push('startDate must be a valid date (YYYY-MM-DD)')
      }
      if (data.endDate && isNaN(Date.parse(data.endDate))) {
        errors.push('endDate must be a valid date (YYYY-MM-DD)')
      }
    }
    
    if (type === 'blog') {
      if (data.tags && !Array.isArray(data.tags)) {
        errors.push('tags must be an array')
      }
      if (data.date && isNaN(Date.parse(data.date))) {
        errors.push('date must be a valid date (YYYY-MM-DD)')
      }
      if (data.featured !== undefined && typeof data.featured !== 'boolean') {
        errors.push('featured must be a boolean')
      }
    }
    
    // Check for empty content
    const contentOnly = fileContent.split('---').slice(2).join('---').trim()
    if (!contentOnly) {
      warnings.push('No content body found (only frontmatter)')
    }
    
  } catch (error) {
    errors.push(Parse error: )
  }
  
  return { errors, warnings }
}

function main() {
  console.log('Validating content files...\n')
  
  let totalErrors = 0
  let totalWarnings = 0
  let totalFiles = 0
  
  for (const type of ['publication', 'project', 'blog']) {
    const typeDir = path.join(CONTENT_DIR, type + 's')
    
    if (!fs.existsSync(typeDir)) {
      console.log(${type}s: directory not found, skipping)
      continue
    }
    
    const files = fs.readdirSync(typeDir).filter(f => f.endsWith('.md') || f.endsWith('.mdx'))
    
    if (files.length === 0) {
      console.log(${type}s: no files found)
      continue
    }
    
    console.log(${type}s ( files):)
    
    for (const file of files) {
      totalFiles++
      const filePath = path.join(typeDir, file)
      const { errors, warnings } = validateFile(filePath, type)
      
      if (errors.length > 0 || warnings.length > 0) {
        console.log(  :)
        for (const error of errors) {
          console.log(    ❌ )
          totalErrors++
        }
        for (const warning of warnings) {
          console.log(    ⚠️  )
          totalWarnings++
        }
      } else {
        console.log(  : ✓)
      }
    }
    console.log()
  }
  
  console.log(\nSummary:  files checked,  errors,  warnings)
  
  if (totalErrors > 0) {
    process.exit(1)
  }
}

main()