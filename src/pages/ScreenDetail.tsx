import { useParams, Link } from 'react-router-dom'
import { screen as screenContent } from '../lib/content'
import PieceDetailLayout from '../components/PieceDetailLayout'

export default function ScreenDetail() {
  const { slug } = useParams<{ slug: string }>()
  const piece = screenContent.find(p => p.slug === slug)

  if (!piece) {
    return (
      <div style={{ textAlign: 'center', padding: '6rem 0' }}>
        <p style={{ fontFamily: 'var(--font-body)', color: 'var(--fg-muted)' }}>Film not found.</p>
        <Link
          to="/screen"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.8rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            borderBottom: '1px solid var(--fg)',
            paddingBottom: '2px',
          }}
        >
          ← Back to Screen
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
      backHref="/screen"
      backLabel="Screen"
      seed={piece.slug.length * 31 + 17}
      transitionName={`poster-screen-${piece.slug}`}
    />
  )
}
