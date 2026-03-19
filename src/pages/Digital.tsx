import MasonryGrid from '../components/MasonryGrid'
import { digital } from '../lib/content'

export default function Digital() {
  return (
    <div>
      <header style={{ marginBottom: '4rem', borderBottom: '1px solid var(--border)', paddingBottom: '2rem' }}>
        <h1
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
            fontWeight: 300,
            color: 'var(--fg)',
            letterSpacing: '-0.03em',
          }}
        >
          Digital
        </h1>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--fg-muted)', marginTop: '0.5rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          {digital.length} {digital.length === 1 ? 'print' : 'prints'}
        </p>
      </header>

      {digital.length === 0 && (
        <p style={{ color: 'var(--fg-muted)', fontFamily: 'var(--font-body)' }}>No prints yet. Drop a .yml file into content/digital/.</p>
      )}

      <MasonryGrid items={digital} />
    </div>
  )
}
