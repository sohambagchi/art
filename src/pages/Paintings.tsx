import ZigZagPiece from '../components/ZigZagPiece'
import { paintings } from '../lib/content'

export default function Paintings() {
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
          Paintings
        </h1>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--fg-muted)', marginTop: '0.5rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          {paintings.length} {paintings.length === 1 ? 'piece' : 'pieces'}
        </p>
      </header>

      {paintings.length === 0 && (
        <p style={{ color: 'var(--fg-muted)', fontFamily: 'var(--font-body)' }}>No pieces yet. Drop a .yml file into content/paintings/.</p>
      )}

      {paintings.map((piece, i) => (
        <ZigZagPiece key={piece.slug} piece={piece} index={i} category="paintings" />
      ))}
    </div>
  )
}
