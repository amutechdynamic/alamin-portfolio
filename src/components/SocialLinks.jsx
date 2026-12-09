import { Github, Linkedin } from 'lucide-react'

const icons = {
  GitHub: Github,
  LinkedIn: Linkedin,
}

export default function SocialLinks({ links, compact = false }) {
  return (
    <div className={`social-links${compact ? ' social-links-compact' : ''}`}>
      {links.map(({ label, url }) => {
        const Icon = icons[label]
        if (!url || !Icon) return null

        return (
          <a key={label} href={url} target="_blank" rel="noreferrer" aria-label={`${label} profile`}>
            <Icon size={17} aria-hidden="true" />
            {!compact && <span>{label}</span>}
          </a>
        )
      })}
    </div>
  )
}
