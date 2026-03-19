const SOCIALS = [
  { label: 'Instagram', handle: '@yourhandle', url: 'https://instagram.com/yourhandle' },
  { label: 'Twitter / X', handle: '@yourhandle', url: 'https://x.com/yourhandle' },
  { label: 'Vimeo', handle: 'vimeo.com/yourhandle', url: 'https://vimeo.com/yourhandle' },
]

export default function Contact() {
  return (
    <div style={{ maxWidth: '480px' }}>
      <h1
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(2rem, 4vw, 3.5rem)',
          fontWeight: 300,
          color: 'var(--fg)',
          letterSpacing: '-0.03em',
          marginBottom: '3rem',
        }}
      >
        Get in touch
      </h1>

      {/* Email */}
      <div style={{ marginBottom: '3rem' }}>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.7rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--fg-muted)',
            marginBottom: '0.5rem',
          }}
        >
          Email
        </p>
        <a
          href="mailto:hello@artist.com"
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.2rem, 2.5vw, 1.8rem)',
            fontWeight: 300,
            color: 'var(--fg)',
            borderBottom: '1px solid var(--border)',
            paddingBottom: '2px',
            transition: 'border-color 0.2s',
          }}
        >
          hello@artist.com
        </a>
      </div>

      {/* Social links */}
      <div>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.7rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--fg-muted)',
            marginBottom: '1rem',
          }}
        >
          Elsewhere
        </p>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {SOCIALS.map(({ label, handle, url }) => (
            <li key={label} style={{ display: 'flex', alignItems: 'baseline', gap: '1rem' }}>
              <span
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--fg-muted)',
                  width: '6rem',
                  flexShrink: 0,
                }}
              >
                {label}
              </span>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.9rem',
                  color: 'var(--fg)',
                  borderBottom: '1px solid transparent',
                  transition: 'border-color 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--fg)')}
                onMouseLeave={e => (e.currentTarget.style.borderColor = 'transparent')}
              >
                {handle}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
