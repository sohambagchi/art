import { Link, useLocation } from 'react-router-dom'
import { useDarkMode } from '../hooks/useDarkMode'

const NAV_LINKS = [
  { to: '/sculptures', label: 'Sculptures' },
  { to: '/paintings',  label: 'Paintings' },
  { to: '/digital',    label: 'Digital' },
  { to: '/stage',      label: 'Stage' },
  { to: '/screen',     label: 'Screen' },
  { to: '/contact',    label: 'Contact' },
]

export default function Layout({ children }: { children: React.ReactNode }) {
  const { isDark, toggle } = useDarkMode()
  const { pathname } = useLocation()

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      {/* ── Nav ─────────────────────────────────────────────────────── */}
      <header
        style={{
          borderBottom: '1px solid var(--border)',
          position: 'sticky',
          top: 0,
          zIndex: 100,
          background: 'var(--bg)',
          transition: 'background 0.4s',
        }}
      >
        <nav
          style={{
            maxWidth: '1400px',
            margin: '0 auto',
            padding: '0 2rem',
            height: '60px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          {/* Wordmark */}
          <Link
            to="/"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.1rem',
              fontWeight: 400,
              letterSpacing: '-0.02em',
              color: 'var(--fg)',
              flexShrink: 0,
            }}
          >
            Portfolio
          </Link>

          {/* Nav links */}
          <ul
            style={{
              display: 'flex',
              gap: '2rem',
              listStyle: 'none',
              alignItems: 'center',
              flexWrap: 'wrap',
            }}
          >
            {NAV_LINKS.map(({ to, label }) => {
              const active = pathname === to || pathname.startsWith(to + '/')
              return (
                <li key={to}>
                  <Link
                    to={to}
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.8rem',
                      fontWeight: active ? 500 : 300,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: active ? 'var(--fg)' : 'var(--fg-muted)',
                      transition: 'color 0.2s',
                    }}
                  >
                    {label}
                  </Link>
                </li>
              )
            })}
          </ul>

          {/* Dark mode toggle */}
          <button
            onClick={toggle}
            aria-label="Toggle dark mode"
            style={{
              fontSize: '1.1rem',
              lineHeight: 1,
              color: 'var(--fg)',
              transition: 'opacity 0.2s',
              flexShrink: 0,
            }}
          >
            {isDark ? '○' : '●'}
          </button>
        </nav>
      </header>

      {/* ── Page content ─────────────────────────────────────────────── */}
      <main
        style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '4rem 2rem 8rem',
        }}
      >
        {children}
      </main>
    </div>
  )
}
