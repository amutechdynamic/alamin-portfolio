import { useState } from 'react'
import { ArrowDownToLine, ArrowUpRight, Github, Image as ImageIcon } from 'lucide-react'

function ScreenshotTile({ projectName, screenshot, index, onOpen, onAvailabilityChange }) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(!screenshot.src)

  return (
    <button
      className={`screenshot-tile${loaded ? ' screenshot-loaded' : ''}`}
      type="button"
      disabled={!loaded}
      aria-label={`Open ${projectName} screenshot ${index + 1}`}
      onClick={() => onOpen(index)}
    >
      {!failed && (
        <img
          src={screenshot.src}
          alt=""
          loading="lazy"
          onLoad={() => {
            setLoaded(true)
            onAvailabilityChange(true)
          }}
          onError={() => {
            setFailed(true)
            onAvailabilityChange(false)
          }}
        />
      )}
      {!loaded && (
        <span className="screenshot-placeholder">
          <ImageIcon size={20} aria-hidden="true" />
          <span>Screenshot {String(index + 1).padStart(2, '0')}</span>
          <small>{screenshot.src.split('/').pop()}</small>
        </span>
      )}
      {loaded && <span className="screenshot-zoom"><ArrowUpRight size={17} aria-hidden="true" /></span>}
    </button>
  )
}

export default function ProjectCard({ project, featured = false, onOpenGallery }) {
  const [loadedSources, setLoadedSources] = useState([])
  const { name, categoryLabel, status, description, technologies, screenshots, githubUrl, liveUrl } = project

  return (
    <article className={`project-card${featured ? ' project-card-featured' : ''}`}>
      <div className="project-visual">
        {screenshots.length > 0 ? (
          <div className="project-gallery" role="group" aria-label={`${name} screenshots`}>
            {screenshots.map((screenshot, index) => (
              <ScreenshotTile
                key={screenshot.src}
                projectName={name}
                screenshot={screenshot}
                index={index}
                onAvailabilityChange={(available) => setLoadedSources((current) => (
                  available
                    ? [...new Set([...current, screenshot.src])]
                    : current.filter((src) => src !== screenshot.src)
                ))}
                onOpen={() => onOpenGallery(
                  project,
                  screenshots.filter(({ src }) => loadedSources.includes(src)),
                  screenshot,
                )}
              />
            ))}
          </div>
        ) : (
          <div className="project-empty-gallery" role="img" aria-label={`${name} screenshots are not available yet`}>
            <ImageIcon size={28} aria-hidden="true" />
            <span>Project screenshots coming soon</span>
          </div>
        )}
        <span className="project-index">{status || categoryLabel}</span>
      </div>
      <div className="project-content">
        <div className="project-title-row">
          <h3>{name}</h3>
          {liveUrl && (
            <a className="icon-link" href={liveUrl} target="_blank" rel="noreferrer" aria-label={`Open ${name} live demo`}>
              <ArrowUpRight size={19} aria-hidden="true" />
            </a>
          )}
        </div>
        <p>{description}</p>
        {technologies.length > 0 ? (
          <ul className="technology-list" aria-label={`${name} technologies`}>
            {technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        ) : (
          <p className="project-meta">Technologies to be added</p>
        )}
        <div className="project-links">
          {githubUrl ? (
            <a href={githubUrl} target="_blank" rel="noreferrer"><Github size={16} aria-hidden="true" /> Source code</a>
          ) : (
            <span className="link-placeholder"><Github size={16} aria-hidden="true" /> GitHub link to be added</span>
          )}
          {liveUrl ? (
            <a href={liveUrl} target="_blank" rel="noreferrer"><ArrowUpRight size={16} aria-hidden="true" /> Live demo</a>
          ) : (
            <span className="link-placeholder"><ArrowDownToLine size={15} aria-hidden="true" /> Demo link to be added</span>
          )}
        </div>
      </div>
    </article>
  )
}
