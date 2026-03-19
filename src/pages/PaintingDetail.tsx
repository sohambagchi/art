import { useParams, Link } from 'react-router-dom'
import { paintings } from '../lib/content'
import PieceDetailLayout from '../components/PieceDetailLayout'

export default function PaintingDetail() {
  const { slug } = useParams<{ slug: string }>()
  const piece = paintings.find(p => p.slug === slug)

  if (!piece) {
    return (
      <div style={{ textAlign: 'center', padding: '6rem 0' }}>
        <p style={{ fontFamily: 'var(--font-body)', color: 'var(--fg-muted)' }}>Painting not found.</p>
        <Link
          to="/paintings"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.8rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            borderBottom: '1px solid var(--fg)',
            paddingBottom: '2px',
          }}
        >
          ← Back to Paintings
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
      backHref="/paintings"
      backLabel="Paintings"
      seed={piece.slug.length * 31 + 13}
      transitionName={`poster-paintings-${piece.slug}`}
    />
  )
}
