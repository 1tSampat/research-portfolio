import Link from 'next/link'
import { Github, Linkedin, Twitter, Mail, Globe, GraduationCap } from 'lucide-react'
import { siteConfig } from '@/content.config'

const socialLinks = [
  { name: 'GitHub', href: siteConfig.links.github, icon: Github, ariaLabel: 'GitHub' },
  { name: 'LinkedIn', href: siteConfig.links.linkedin, icon: Linkedin, ariaLabel: 'LinkedIn' },
  { name: 'Twitter', href: siteConfig.links.twitter, icon: Twitter, ariaLabel: 'Twitter' },
  { name: 'Email', href: 'mailto:' + siteConfig.email, icon: Mail, ariaLabel: 'Email' },
  { name: 'Google Scholar', href: siteConfig.links.scholar, icon: GraduationCap, ariaLabel: 'Google Scholar' },
  { name: 'ORCID', href: siteConfig.links.orcid, icon: Globe, ariaLabel: 'ORCID' },
]

const footerLinks = {
  Research: [
    { name: 'Publications', href: '/publications' },
    { name: 'Projects', href: '/projects' },
    { name: 'Blog', href: '/blog' },
  ],
  About: [
    { name: 'CV', href: '/cv' },
    { name: 'Contact', href: '/contact' },
  ],
  Connect: [
    { name: 'GitHub', href: siteConfig.links.github, external: true },
    { name: 'LinkedIn', href: siteConfig.links.linkedin, external: true },
    { name: 'Twitter', href: siteConfig.links.twitter, external: true },
    { name: 'Google Scholar', href: siteConfig.links.scholar, external: true },
    { name: 'ORCID', href: siteConfig.links.orcid, external: true },
  ],
}

export function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="col-span-2 lg:col-span-2">
            <Link href="/" className="flex items-center space-x-3 mb-6" aria-label="Go to homepage">
              <span className="font-display text-xl font-semibold text-[var(--ink)] tracking-tight">
                YS
              </span>
              <span className="font-display text-xl font-light text-[var(--ink-3)] tracking-tight">
                YS
              </span>
            </Link>
            <p className="text-sm text-[var(--ink-3)] max-w-xs leading-relaxed mb-6">
              K
            </p>
            <div className="flex flex-wrap gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={social.ariaLabel}
                  className="h-10 w-10 rounded-[var(--radius-control)] border border-[var(--line)] flex items-center justify-center text-[var(--ink-3)] hover:border-[var(--accent)] hover:text-[var(--accent)] hover:bg-[var(--accent-light)] transition-all duration-[var(--dur-fast)]"
                >
                  <social.icon className="h-5 w-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-ui font-semibold text-[var(--ink-3)] tracking-wider uppercase mb-4">Research</h3>
            <ul className="space-y-3">
              {footerLinks.Research.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--ink-2)] hover:text-[var(--accent)] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-ui font-semibold text-[var(--ink-3)] tracking-wider uppercase mb-4">About</h3>
            <ul className="space-y-3">
              {footerLinks.About.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--ink-2)] hover:text-[var(--accent)] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-ui font-semibold text-[var(--ink-3)] tracking-wider uppercase mb-4">Connect</h3>
            <ul className="space-y-3">
              {footerLinks.Connect.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[var(--ink-2)] hover:text-[var(--accent)] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 lg:mt-16 border-t border-[var(--line)] pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-xs text-[var(--ink-3)]">
              © \ \. All rights reserved.
            </p>
            <p className="text-xs text-[var(--ink-3)]">
              Built with Next.js, TypeScript, and Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
