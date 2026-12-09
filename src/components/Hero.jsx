import { ArrowDown, ArrowRight, Download, Github, MessageCircle } from 'lucide-react'
import { personal } from '../data/personal'
import { contact } from '../data/contact'
import { socialLinks } from '../data/socials'
import ProfilePortrait from './ProfilePortrait'

export default function Hero() {
  const github = socialLinks.find((link) => link.label === 'GitHub')?.url

  return (
    <section className="hero-section" id="home">
      <div className="hero-grid container">
        <div className="hero-copy">
          <p className="hero-kicker"><span className="status-dot" /> {personal.location} <span className="kicker-divider" /> Available for opportunities</p>
          <h1>{personal.tagline}</h1>
          <p className="hero-subtitle">{personal.subtitle}</p>
          <p className="hero-intro">{personal.introduction}</p>
          <div className="hero-actions">
            <a className="button button-gold" href="#projects">View projects <ArrowRight size={17} aria-hidden="true" /></a>
            <a
              className="button button-outline"
              href={contact.whatsapp}
              target="_blank"
              rel="noreferrer"
              aria-label={`Chat with Alamin on WhatsApp at ${contact.whatsappNumber}`}
            >
              <MessageCircle size={16} aria-hidden="true" /> WhatsApp
            </a>
            <a className="button button-outline" href={personal.resumePdf} download="Alamin_Muhammad_CV.pdf">Download My CV <Download size={16} aria-hidden="true" /></a>
            <a className="button button-text" href="#contact">Contact me</a>
          </div>
          <div className="hero-socials">
            <span>Find me on</span>
            {github && <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={18} /><span>GitHub</span></a>}
          </div>
        </div>
        <div className="hero-portrait-area">
          <div className="hero-portrait-halo" />
          <ProfilePortrait
            src={personal.heroImage}
            alt={`Portrait of ${personal.name}`}
            variant="hero"
            loading="eager"
            objectPosition={personal.heroImagePosition}
          />
          <div className="hero-art-caption"><span>DESIGN WITH INTENTION</span><span>BUILD WITH PURPOSE</span></div>
        </div>
      </div>
      <a className="scroll-cue container" href="#about"><span>Scroll to explore</span><ArrowDown size={15} aria-hidden="true" /></a>
    </section>
  )
}
