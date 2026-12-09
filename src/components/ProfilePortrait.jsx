import { useState } from 'react'
import { UserRound } from 'lucide-react'

export default function ProfilePortrait({ src, alt, variant, loading = 'lazy', objectPosition }) {
  const [unavailable, setUnavailable] = useState(!src)

  return (
    <div className={`profile-portrait profile-portrait-${variant}`}>
      {!unavailable ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          style={{ objectPosition }}
          onError={() => setUnavailable(true)}
        />
      ) : (
        <div className="profile-placeholder" role="img" aria-label={`${alt} placeholder`}>
          <UserRound size={variant === 'hero' ? 42 : 27} strokeWidth={1.2} aria-hidden="true" />
          <span>AM</span>
          <small>{variant === 'hero' ? 'Add your portrait' : 'About portrait'}</small>
        </div>
      )}
    </div>
  )
}
