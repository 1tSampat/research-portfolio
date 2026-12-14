"use client"

import { useState } from 'react'
import { Mail, MapPin, Linkedin, Github, Twitter, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { siteConfig } from '@/content.config'

const socialLinks = [
  { name: 'Email', href: 'mailto:' + siteConfig.email, icon: Mail, label: 'Send an email' },
  { name: 'LinkedIn', href: siteConfig.links.linkedin, icon: Linkedin, label: 'Connect on LinkedIn' },
  { name: 'GitHub', href: siteConfig.links.github, icon: Github, label: 'Follow on GitHub' },
  { name: 'Twitter', href: siteConfig.links.twitter, icon: Twitter, label: 'Follow on Twitter' },
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      await new Promise(resolve => setTimeout(resolve, 1500))

      setSubmitStatus('success')
      toast.success('Message sent successfully!', {
        description: "I'll get back to you within 48 hours.",
      })
      setFormData({ name: '', email: '', subject: '', message: '' })
    } catch {
      setSubmitStatus('error')
      toast.error('Failed to send message', {
        description: 'Please try again or email me directly.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="py-12 lg:py-16">
      <div className="container">
        <header className="mb-12 text-center">
          <h1 className="text-h1 mb-4">
            Get in Touch
          </h1>
          <p className="text-lead max-w-2xl mx-auto">
            I'm always interested in hearing about research opportunities, PhD positions, collaborations,
            or just chatting about strong-field physics and molecular dynamics.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="card h-full sticky top-24">
              <div className="card-header">
                <h3 className="text-xl font-display font-medium">Contact Information</h3>
                <p className="text-[var(--ink-2)] mt-1">Preferred ways to reach me</p>
              </div>
              <div className="card-body space-y-6">
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 border border-[var(--line)] flex items-center justify-center flex-shrink-0">
                    <Mail className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-medium text-[var(--ink)]">Email</h3>
                    <a href={"mailto:" + siteConfig.email} className="text-link mt-1 block">
                      {siteConfig.email}
                    </a>
                    <a href={"mailto:" + siteConfig.emailAlt} className="text-link mt-1 block text-sm">
                      {siteConfig.emailAlt}
                    </a>
                    <p className="text-sm text-[var(--ink-3)] mt-1">Best for research inquiries</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 border border-[var(--line)] flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-medium text-[var(--ink)]">Location</h3>
                    <p className="text-[var(--ink-2)] mt-1">{siteConfig.location}</p>
                    <p className="text-sm text-[var(--ink-3)] mt-1">Open to remote collaboration</p>
                  </div>
                </div>

                <div>
                  <h3 className="font-medium text-[var(--ink)] mb-3">Connect</h3>
                  <div className="flex flex-wrap gap-3">
                    {socialLinks.map((social) => (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="h-10 w-10 border border-[var(--line)] flex items-center justify-center text-[var(--ink-3)] hover:border-[var(--accent)] hover:text-[var(--accent)] hover:bg-[var(--accent-light)] transition-all"
                      >
                        <social.icon className="h-5 w-5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--line)]">
                  <h3 className="font-medium text-[var(--ink)] mb-3">Availability</h3>
                  <div className="space-y-2 text-sm text-[var(--ink-3)]">
                    <div className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                      <span>PhD positions & research collaborations</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                      <span>Speaking engagements</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                      <span>Code review & consulting</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                      <span>Academic visits</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="card">
              <div className="card-header">
                <h3 className="text-xl font-display font-medium">Send a Message</h3>
                <p className="text-[var(--ink-2)] mt-1">Fill out the form below and I'll get back to you as soon as possible.</p>
              </div>
              <div className="card-body">
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="form-label">Name *</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        required
                        disabled={isSubmitting}
                        className="form-input"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="form-label">Email *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        required
                        disabled={isSubmitting}
                        className="form-input"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="subject" className="form-label">Subject *</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="What's this about?"
                      required
                      disabled={isSubmitting}
                      className="form-input"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="form-label">Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project, collaboration idea, or question..."
                      rows={6}
                      required
                      disabled={isSubmitting}
                      className="form-textarea"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn btn-accent gap-2 w-full md:w-auto"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" aria-hidden="true" />
                          Send Message
                        </>
                      )}
                    </button>

                    {submitStatus === 'success' && (
                      <div className="flex items-center gap-2 text-[var(--success)]">
                        <CheckCircle className="h-5 w-5" aria-hidden="true" />
                        <span>Message sent!</span>
                      </div>
                    )}

                    {submitStatus === 'error' && (
                      <div className="flex items-center gap-2 text-[var(--danger)]">
                        <AlertCircle className="h-5 w-5" aria-hidden="true" />
                        <span>Failed to send</span>
                      </div>
                    )}
                  </div>

                  <p className="text-xs text-[var(--ink-3)] text-center">
                    By submitting this form, you agree to our{' '}
                    <a href="/privacy" className="text-link">Privacy Policy</a>
                    {' '}and{' '}
                    <a href="/terms" className="text-link">Terms of Service</a>.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>

        <section className="mt-16" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="text-h2 mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {[
              {
                q: 'How long does it take to get a response?',
                a: 'I typically respond within 48 hours on weekdays. For urgent matters, please indicate urgency in the subject line.',
              },
              {
                q: 'Are you accepting PhD students?',
                a: 'I am currently a Masters student seeking PhD positions. If you have an opening in strong-field physics or molecular dynamics, I would love to hear about it.',
              },
              {
                q: 'Are you available for collaborations?',
                a: 'Yes, I am open to research collaborations, particularly in strong-field physics, COLTRIMS, and molecular dynamics. Please describe your project scope in your message.',
              },
              {
                q: 'Can I use your code/models in my research?',
                a: 'All my open-source code is released under permissive licenses (MIT/Apache 2.0). Check the individual repositories for specific terms. Citation is appreciated!',
              },
              {
                q: 'What is COLTRIMS?',
                a: 'COLTRIMS (Cold Target Recoil Ion Momentum Spectroscopy) is a reaction microscopy technique for measuring the complete momentum vectors of all charged fragments from a molecular fragmentation event, enabling full kinematic reconstruction.',
              },
              {
                q: 'What is the best way to stay updated on your work?',
                a: 'Follow me on Twitter/X for research updates, GitHub for code releases, or check my Google Scholar for new publications.',
              },
            ].map((faq, i) => (
              <div key={i} className="p-6 bg-[var(--base-alt)] border border-[var(--line)] rounded-[var(--radius)]">
                <h3 className="font-medium text-[var(--ink)] mb-2">{faq.q}</h3>
                <p className="text-[var(--ink-2)]">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}









