import { ArrowRight, BriefcaseBusiness, Check, Code2, Download, GraduationCap, MapPin, Mail, MessageCircle, Sparkles } from 'lucide-react'
import Navbar from './components/Navbar'
import SectionHeading from './components/SectionHeading'
import ProjectCard from './components/ProjectCard'
import SocialLinks from './components/SocialLinks'
import ContactForm from './components/ContactForm'
import { personal } from './data/personal'
import { skillGroups } from './data/skills'
import { projects, projectFilters } from './data/projects'
import { socialLinks } from './data/socials'
import { contact } from './data/contact'
import Hero from './components/Hero'
import ProfilePortrait from './components/ProfilePortrait'
import ImageLightbox from './components/ImageLightbox'
import { useState } from 'react'
import { useEffect, useRef } from 'react'

function ResumeSection() {
  const resumeHref = personal.resumePdf
  return (
    <section className="section resume-section" id="resume">
      <div className="container resume-layout">
        <div>
          <p className="eyebrow">A closer look</p>
          <h2>Resume &amp; CV</h2>
          <p className="resume-copy">Download my CV for a concise overview of my skills, projects and experience.</p>
          {resumeHref ? (
            <a className="button button-gold" href={resumeHref} download="Alamin_Muhammad_CV.pdf">Download My CV <Download size={16} aria-hidden="true" /></a>
          ) : (
            <p className="resume-edit-note"><span className="status-dot" /> CV PDF not added yet — set <code>resumePdf</code> in <code>src/data/personal.js</code>.</p>
          )}
        </div>
        <div className="resume-preview" aria-label={resumeHref ? 'CV preview' : 'CV preview placeholder'}>
          {resumeHref ? (
            <iframe title="Alamin Muhammad CV preview" src={`${resumeHref}#view=FitH`} />
          ) : (
            <div className="resume-placeholder">
              <div className="resume-placeholder-top"><span className="brand-mark">AM</span><span>CURRICULUM VITAE</span></div>
              <div className="resume-placeholder-line resume-placeholder-line-long" />
              <div className="resume-placeholder-line resume-placeholder-line-short" />
              <div className="resume-placeholder-rule" />
              <div className="resume-placeholder-line" />
              <div className="resume-placeholder-line resume-placeholder-line-long" />
              <div className="resume-placeholder-line resume-placeholder-line-medium" />
              <span className="resume-placeholder-label">PDF PREVIEW PLACEHOLDER</span>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

function ContactLinks() {
  const items = [
    { label: 'Email', value: contact.email, href: contact.email ? `mailto:${contact.email}` : '', icon: Mail },
    { label: 'GitHub', value: contact.github ? 'View profile' : '', href: contact.github, icon: Code2 },
    { label: 'LinkedIn', value: contact.linkedin ? 'Connect with me' : '', href: contact.linkedin, icon: BriefcaseBusiness },
    { label: 'WhatsApp', value: contact.whatsappNumber, href: contact.whatsapp, icon: MessageCircle, linkLabel: 'Chat with Alamin on WhatsApp' },
  ]

  return (
    <div className="contact-methods">
      {items.filter(({ href }) => href).map(({ label, value, href, icon: Icon, linkLabel }) => (
        <div className="contact-method" key={label}>
          <span className="contact-icon"><Icon size={17} aria-hidden="true" /></span>
          <span><small>{label}</small><a href={href} aria-label={linkLabel} target={label === 'Email' ? undefined : '_blank'} rel={label === 'Email' ? undefined : 'noreferrer'}>{value}</a></span>
        </div>
      ))}
    </div>
  )
}

export default function App() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [activeGallery, setActiveGallery] = useState(null)
  const lightboxOpener = useRef(null)
  const visibleProjects = activeFilter === 'all'
    ? projects
    : projects.filter((project) => project.category === activeFilter)

  useEffect(() => {
    if (!activeGallery) return undefined

    return () => {
      lightboxOpener.current?.focus()
    }
  }, [Boolean(activeGallery)])

  function openGallery(project, screenshots, selectedScreenshot, opener) {
    const index = screenshots.findIndex(({ src }) => src === selectedScreenshot.src)
    if (index < 0) return

    lightboxOpener.current = opener
    setActiveGallery({ projectName: project.name, screenshots, index })
  }

  function navigateGallery(direction) {
    setActiveGallery((current) => {
      if (!current) return current
      const count = current.screenshots.length
      return { ...current, index: (current.index + direction + count) % count }
    })
  }

  return (
    <>
      <a className="skip-link sr-only" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content">
        <Hero />

        <section className="section about-section" id="about">
          <div className="container about-layout">
            <SectionHeading eyebrow="A little about me" title="Curious by nature. Builder by choice." />
            <div className="about-copy">
              <div className="about-intro">
                <ProfilePortrait
                  src={personal.aboutImage}
                  alt={`Profile picture of ${personal.name}`}
                  variant="about"
                  objectPosition={personal.aboutImagePosition}
                />
                <p>{personal.about}</p>
              </div>
              <div className="about-facts">
                <div><MapPin size={17} aria-hidden="true" /><span><small>Based in</small>{personal.location}</span></div>
                <div><Sparkles size={17} aria-hidden="true" /><span><small>Currently</small>Building &amp; learning</span></div>
                <div><BriefcaseBusiness size={17} aria-hidden="true" /><span><small>Open to</small>Roles &amp; freelance</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="container">
            <SectionHeading
              eyebrow="The toolkit"
              title="Technical skills"
              description="A growing set of tools I use to bring ideas to life—without made-up ratings or inflated claims."
            />
            <div className="skills-grid">
              {skillGroups.map((group, index) => (
                <article className="skill-card" key={group.title}>
                  <span className="skill-number">0{index + 1}</span>
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                  <ul>{group.skills.map((skill) => <li key={skill}><Check size={14} aria-hidden="true" />{skill}</li>)}</ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="container">
            <SectionHeading
              eyebrow="Selected work"
              title="Projects with purpose."
              description="A selection of projects built for real-world needs. Screenshots, technologies and repository links can be added as they become available."
            />
            <div className="project-filters" role="group" aria-label="Filter projects">
              {projectFilters.map((filter) => (
                <button
                  className={`project-filter${activeFilter === filter.value ? ' active' : ''}`}
                  key={filter.value}
                  type="button"
                  aria-pressed={activeFilter === filter.value}
                  onClick={() => setActiveFilter(filter.value)}
                >
                  {filter.label}
                  {filter.value === 'all' && <span className="filter-count">{projects.length}</span>}
                </button>
              ))}
            </div>
            <div className="projects-grid" aria-live="polite">
              {visibleProjects.map((project) => (
                <ProjectCard
                  key={project.name}
                  project={project}
                  featured
                  onOpenGallery={(selectedProject, screenshots, screenshot) => (
                    openGallery(selectedProject, screenshots, screenshot, document.activeElement)
                  )}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="section journey-section" id="experience">
          <div className="container">
            <SectionHeading
              eyebrow="The journey"
              title="Experience &amp; education"
              description="A work in progress, just like every good developer. This section is ready for verified experience and education details."
            />
            <div className="journey-grid">
              <article className="journey-card">
                <div className="journey-icon"><BriefcaseBusiness size={19} aria-hidden="true" /></div>
                <div><p className="eyebrow">Experience</p><h3>Building through practical projects</h3><p>Developing my full-stack skills through hands-on projects, experimentation and continuous learning.</p><span className="journey-tag">Independent projects</span></div>
              </article>
              <article className="journey-card" id="education">
                <div className="journey-icon"><GraduationCap size={20} aria-hidden="true" /></div>
                <div><p className="eyebrow">Education</p><h3>Education details coming soon</h3><p>Formal education and training can be added here when the details are ready to share.</p><span className="journey-tag">Details to be added</span></div>
              </article>
            </div>
          </div>
        </section>

        <ResumeSection />

        <section className="section contact-section" id="contact">
          <div className="container">
            <SectionHeading
              eyebrow="Start a conversation"
              title="Have a good idea?"
              description="Whether you’re hiring, exploring a collaboration or have a project in mind, I’d be glad to hear from you."
            />
            <div className="contact-layout">
              <div className="contact-aside">
                <p className="contact-aside-copy">Let’s make something useful, thoughtful and built to last.</p>
                <a className="button button-gold contact-cv-button" href={personal.resumePdf} download="Alamin_Muhammad_CV.pdf">
                  Download My CV <Download size={16} aria-hidden="true" />
                </a>
                <ContactLinks />
                <SocialLinks links={socialLinks} />
              </div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="brand footer-brand" href="#home"><span className="brand-mark">AM</span><span className="brand-name">{personal.name}</span></a>
          <p>Designed with intention. Built with care.</p>
          <a href="#home" className="back-to-top">Back to top <ArrowRight size={15} aria-hidden="true" /></a>
          <span className="footer-copyright">© {new Date().getFullYear()} {personal.name}</span>
        </div>
      </footer>
      {activeGallery && (
        <ImageLightbox
          gallery={activeGallery}
          onClose={() => setActiveGallery(null)}
          onNavigate={navigateGallery}
        />
      )}
    </>
  )
}
