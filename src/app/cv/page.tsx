"use client"

import { Download, Award, GraduationCap, Briefcase, BookOpen, Code, MapPin, Calendar, ExternalLink } from 'lucide-react'
import { cn, formatDate, formatYear } from '@/lib/utils'
import { siteConfig } from '@/content.config'

const experience = [
  {
    id: '1',
    role: 'Masters Student',
    organization: siteConfig.institution,
    location: siteConfig.location,
    startDate: '2022-08',
    endDate: undefined,
    current: true,
    description: [
      'Researching ionization and dissociation dynamics of atomic and molecular species under intense laser fields',
      'Using COLTRIMS reaction microscopy for high-resolution momentum imaging',
      'Focus on simple diatomic homonuclear molecules with extension to hydrocarbons',
      'Combining strong-field physics with advanced detection techniques',
    ],
    technologies: ['Python', 'ROOT', 'C++', 'COLTRIMS', 'Data Analysis'],
  },
]

const education = [
  {
    id: '1',
    degree: 'M.S.',
    field: 'Physics',
    institution: siteConfig.institution,
    location: siteConfig.location,
    startDate: '2022-08',
    endDate: '2025-06',
    honors: [
      'Research focus: Strong-field molecular physics',
    ],
    thesis: 'Ionization and dissociation dynamics of diatomic molecules in intense laser fields using COLTRIMS',
  },
  {
    id: '2',
    degree: 'B.S.',
    field: 'Physics',
    institution: 'Your Undergraduate University',
    location: 'City, Country',
    startDate: '2018-08',
    endDate: '2022-05',
    honors: [
      'Add your honors here',
    ],
  },
]

const skills = [
  {
    category: 'Physics & Research',
    items: ['Strong-Field Physics', 'COLTRIMS / Reaction Microscopy', 'Molecular Dynamics', 'Ionization Theory', 'Data Analysis', 'Experimental Design'],
  },
  {
    category: 'Programming & Computation',
    items: ['Python', 'C++', 'ROOT Framework', 'NumPy/SciPy', 'Matplotlib', 'Git', 'Linux'],
  },
  {
    category: 'Experimental Techniques',
    items: ['Ultrafast Lasers', 'Vacuum Systems', 'Electron/Ion Spectrometers', 'Coincidence Detection', 'Data Acquisition'],
  },
  {
    category: 'Soft Skills',
    items: ['Scientific Writing', 'Presentation', 'Collaboration', 'Problem Solving', 'Mentoring'],
  },
]

const honors = [
  { year: 2024, title: 'Conference Travel Grant', organization: siteConfig.institution },
  { year: 2023, title: 'Research Excellence Award', organization: siteConfig.institution },
]

const selectedPublications = [
  { year: 2024, title: 'Add your publications in src/content/publications/', venue: 'Journal Name', authors: 'Y Sampat Kumar et al.' },
]

export default function CVPage() {
  return (
    <div className="py-12 lg:py-16">
      <div className="container max-w-4xl">
        <header className="mb-12 text-center">
          <h1 className="text-h1 mb-4">
            Curriculum Vitae
          </h1>
          <p className="text-lead mb-6 max-w-2xl mx-auto">
            {siteConfig.bio}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => window.print()}
              className="btn btn-outline gap-2"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download PDF
            </button>
            <a
              href={siteConfig.links.scholar}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link inline-flex items-center gap-2 text-sm"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Google Scholar
            </a>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link inline-flex items-center gap-2 text-sm"
            >
              <Code className="h-4 w-4" aria-hidden="true" />
              GitHub
            </a>
          </div>
        </header>

        <section className="mb-12" aria-labelledby="experience-heading">
          <h2 id="experience-heading" className="text-h2 mb-6 flex items-center gap-2">
            <Briefcase className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
            Research Experience
          </h2>
          <div className="space-y-6">
            {experience.map((exp) => (
              <div key={exp.id} className="card border-l-4 border-[var(--accent)]">
                <div className="card-header">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                    <div>
                      <h3 className="text-h4">{exp.role}</h3>
                      <p className="text-[var(--accent)] font-medium mt-1">{exp.organization}</p>
                    </div>
                    <div className="text-right sm:text-left flex flex-col items-end sm:items-start gap-1">
                      <span className="text-sm text-[var(--ink-3)] flex items-center gap-1">
                        <MapPin className="h-3 w-3" aria-hidden="true" />
                        {exp.location}
                      </span>
                      <span className="text-sm text-[var(--ink-3)] flex items-center gap-1">
                        <Calendar className="h-3 w-3" aria-hidden="true" />
                        {formatDate(exp.startDate)} – {exp.current ? 'Present' : formatDate(exp.endDate!)}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="card-body pt-0">
                  <ul className="space-y-2 text-[var(--ink-2)]">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[var(--accent)] mt-1" aria-hidden="true">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  {exp.technologies && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span key={tech} className="badge badge-secondary text-xs">{tech}</span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12" aria-labelledby="education-heading">
          <h2 id="education-heading" className="text-h2 mb-6 flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
            Education
          </h2>
          <div className="space-y-4">
            {education.map((edu) => (
              <div key={edu.id} className="card">
                <div className="card-body">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg">{edu.degree} in {edu.field}</h3>
                      </div>
                      <p className="text-[var(--accent)] font-medium">{edu.institution}</p>
                      <p className="text-sm text-[var(--ink-3)] flex items-center gap-1 mt-1">
                        <MapPin className="h-3 w-3" aria-hidden="true" />
                        {edu.location}
                      </p>
                      {edu.thesis && (
                        <p className="text-sm text-[var(--ink-2)] mt-2 italic">
                          Thesis: &ldquo;{edu.thesis}&rdquo;
                        </p>
                      )}
                      {edu.honors && edu.honors.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-2">
                          {edu.honors.map((honor) => (
                            <span key={honor} className="badge badge-outline text-xs">{honor}</span>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="text-right sm:text-left whitespace-nowrap">
                      <span className="text-sm text-[var(--ink-3)] flex items-center gap-1 justify-end">
                        <Calendar className="h-3 w-3" aria-hidden="true" />
                        {formatYear(edu.startDate)} – {formatYear(edu.endDate)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12" aria-labelledby="skills-heading">
          <h2 id="skills-heading" className="text-h2 mb-6 flex items-center gap-2">
            <Code className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
            Technical Skills
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {skills.map((skill) => (
              <div key={skill.category} className="card">
                <div className="card-header">
                  <h3 className="text-sm font-ui font-semibold text-[var(--ink-3)] tracking-wider uppercase">{skill.category}</h3>
                </div>
                <div className="card-body pt-0">
                  <div className="flex flex-wrap gap-2">
                    {skill.items.map((item) => (
                      <span key={item} className="badge badge-outline text-xs">{item}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12" aria-labelledby="honors-heading">
          <h2 id="honors-heading" className="text-h2 mb-6 flex items-center gap-2">
            <Award className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
            Honors & Awards
          </h2>
          <div className="space-y-3">
            {honors.map((honor) => (
              <div
                key={honor.year + "-" + honor.title}
                className="flex items-center gap-4 p-4 bg-[var(--base-alt)] border border-[var(--line)] rounded-[var(--radius)]"
              >
                <div className="w-12 h-12 rounded-full bg-[var(--accent-light)] flex items-center justify-center flex-shrink-0">
                  <Award className="h-6 w-6 text-[var(--accent)]" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-medium text-[var(--ink)]">{honor.title}</p>
                  <p className="text-sm text-[var(--ink-3)]">{honor.organization}</p>
                </div>
                <div className="ml-auto text-right whitespace-nowrap text-sm font-medium text-[var(--accent)]">
                  {honor.year}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12" aria-labelledby="selected-publications-heading">
          <h2 id="selected-publications-heading" className="text-h2 mb-6 flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
            Selected Publications
          </h2>
          <p className="text-[var(--ink-2)] mb-6">
            For a complete list, see the <a href="/publications" className="text-link">Publications</a> page.
          </p>
          <div className="space-y-3">
            {selectedPublications.map((pub, i) => (
              <div key={i} className="p-4 bg-[var(--base-alt)] border border-[var(--line)] rounded-[var(--radius)]">
                <p className="font-medium text-[var(--ink)]">{pub.title}</p>
                <p className="text-sm text-[var(--ink-3)] mt-1">
                  {pub.authors} • {pub.venue} • {pub.year}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}









