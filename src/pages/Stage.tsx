import { Link } from 'react-router-dom'
import ZigZagPiece from '../components/ZigZagPiece'
import { stage } from '../lib/content'

export default function Stage() {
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
          Stage
        </h1>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--fg-muted)', marginTop: '0.5rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          {stage.length} {stage.length === 1 ? 'production' : 'productions'}
        </p>
      </header>

      {stage.length === 0 && (
        <p style={{ color: 'var(--fg-muted)', fontFamily: 'var(--font-body)' }}>No productions yet. Drop a .yml file into content/stage/.</p>
      )}

      {stage.map((piece, i) => (
        <div key={piece.slug}>
          <ZigZagPiece piece={piece} index={i} showPoster category="stage" />

          {/* Watch Now button — only for pieces with video, shown separately below the piece */}
          {piece.youtube && (
            <div style={{ marginTop: '-6rem', marginBottom: '10rem', paddingLeft: i % 2 === 0 ? '0' : '50%' }}>
              <Link
                to={`/stage/${piece.slug}`}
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
