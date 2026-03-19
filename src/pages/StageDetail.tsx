import { useParams, Link } from 'react-router-dom'
import { stage } from '../lib/content'
import PieceDetailLayout from '../components/PieceDetailLayout'

export default function StageDetail() {
  const { slug } = useParams<{ slug: string }>()
  const piece = stage.find(p => p.slug === slug)

  if (!piece) {
    return (
      <div style={{ textAlign: 'center', padding: '6rem 0' }}>
        <p style={{ fontFamily: 'var(--font-body)', color: 'var(--fg-muted)' }}>Production not found.</p>
        <Link
          to="/stage"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.8rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            borderBottom: '1px solid var(--fg)',
            paddingBottom: '2px',
          }}
        >
          ← Back to Stage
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
      youtube={piece.youtube}
      vimeo={piece.vimeo}
      backHref="/stage"
      backLabel="Stage"
      seed={piece.slug.length * 31 + 3}
      transitionName={`poster-stage-${piece.slug}`}
    />
  )
}
