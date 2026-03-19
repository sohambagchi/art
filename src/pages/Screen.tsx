import { Link } from 'react-router-dom'
import ZigZagPiece from '../components/ZigZagPiece'
import { screen as screenContent } from '../lib/content'

export default function Screen() {
  return (
    <div>
      <header style={{ marginBottom: '6rem', borderBottom: '1px solid var(--border)', paddingBottom: '2rem' }}>
        <h1
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
            fontWeight: 300,
            color: 'var(--fg)',
            letterSpacing: '-0.03em',
          }}
        >
          Screen
        </h1>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--fg-muted)', marginTop: '0.5rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          {screenContent.length} {screenContent.length === 1 ? 'film' : 'films'}
        </p>
      </header>

      {screenContent.length === 0 && (
        <p style={{ color: 'var(--fg-muted)', fontFamily: 'var(--font-body)' }}>No films yet. Drop a .yml file into content/screen/.</p>
      )}

      {screenContent.map((piece, i) => (
        <div key={piece.slug}>
          <ZigZagPiece piece={piece} index={i} showPoster category="screen" />

          {/* Watch Now button — only for pieces with video */}
          {piece.youtube && (
            <div style={{ marginTop: '-6rem', marginBottom: '10rem', paddingLeft: i % 2 === 0 ? '0' : '50%' }}>
              <Link
                to={`/screen/${piece.slug}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.8rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--fg)',
                  borderBottom: '1px solid var(--fg)',
                  paddingBottom: '2px',
                  transition: 'opacity 0.2s',
                }}
              >
                ▶ Watch
              </Link>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
