import { useParams, Link } from 'react-router-dom'
import { sculptures } from '../lib/content'
import PieceDetailLayout from '../components/PieceDetailLayout'

export default function SculptureDetail() {
  const { slug } = useParams<{ slug: string }>()
  const piece = sculptures.find(p => p.slug === slug)

  if (!piece) {
    return (
      <div style={{ textAlign: 'center', padding: '6rem 0' }}>
        <p style={{ fontFamily: 'var(--font-body)', color: 'var(--fg-muted)' }}>Sculpture not found.</p>
        <Link
          to="/sculptures"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.8rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            borderBottom: '1px solid var(--fg)',
            paddingBottom: '2px',
          }}
        >
          ← Back to Sculptures
        </Link>
      </div>
    )
  }

  return (
    <PieceDetailLayout
      title={piece.title}
      description={piece.description}
      poster={piece.poster}
      images={piece.images}
      backHref="/sculptures"
      backLabel="Sculptures"
      seed={piece.slug.length * 31 + 7}
      transitionName={`poster-sculptures-${piece.slug}`}
    />
  )
}
