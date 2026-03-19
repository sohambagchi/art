import { Link } from 'react-router-dom'
import type { CarouselImage } from '../lib/content'
import PieceCarousel from './PieceCarousel'
import YouTubeEmbed from './YouTubeEmbed'

interface PieceDetailLayoutProps {
  title: string
  description: string
  poster?: string
  images: CarouselImage[]
  youtube?: string
  vimeo?: string
  backHref: string
  backLabel: string
  seed?: number
  /** Must match the transitionName passed to OverlappingImages on the list page. */
  transitionName?: string
}

export default function PieceDetailLayout({
  title,
  description,
  poster,
  images,
  youtube,
  vimeo,
  backHref,
  backLabel,
  seed = 42,
  transitionName,
}: PieceDetailLayoutProps) {
  // The effective poster is the designated poster, or falls back to first image
  const effectivePoster = poster ?? images[0]?.src
  // Carousel shows all images
  const carouselImages = images

  return (
    <div>
      {/* Back link */}
      <Link
        to={backHref}
        style={{
          display: 'inline-block',
          fontFamily: 'var(--font-body)',
          fontSize: '0.75rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: 'var(--fg-muted)',
          marginBottom: '3rem',
          transition: 'color 0.2s',
        }}
      >
        ← {backLabel}
      </Link>

      {/* Two-column header: poster left, title+desc right */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '4rem',
          alignItems: 'start',
          marginBottom: 0,
        }}
      >
        {/* Poster */}
        <div
          style={{
            borderRadius: '2px',
            overflow: 'hidden',
            boxShadow: '0 20px 60px rgba(0,0,0,0.14)',
            ...(transitionName ? { viewTransitionName: transitionName } : {}),
          } as React.CSSProperties}
        >
          {effectivePoster ? (
            <img
              src={effectivePoster}
              alt={title}
              style={{ width: '100%', display: 'block', objectFit: 'cover' }}
            />
          ) : (
            <div style={{ aspectRatio: '4/5', background: 'var(--border)' }} />
          )}
        </div>

        {/* Text */}
        <div style={{ paddingTop: '1rem' }}>
          <h1
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2rem, 3.5vw, 3rem)',
              fontWeight: 300,
              color: 'var(--fg)',
              letterSpacing: '-0.03em',
              marginBottom: '1.5rem',
              lineHeight: 1.1,
            }}
          >
            {title}
          </h1>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.95rem',
              lineHeight: 1.85,
              color: 'var(--fg-muted)',
            }}
          >
            {description}
          </p>
        </div>
      </div>

      {/* Separator */}
      {carouselImages.length > 0 && (
        <hr style={{ border: 0, borderTop: '1px solid var(--border)', margin: '5rem 0' }} />
      )}

      {/* Carousel — centered */}
      {carouselImages.length > 0 && (
        <div style={{ marginBottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <PieceCarousel images={carouselImages} seed={seed} />
        </div>
      )}

      {/* Separator */}
      {(youtube || vimeo) && (
        <hr style={{ border: 0, borderTop: '1px solid var(--border)', margin: '5rem 0' }} />
      )}

      {/* Video embed */}
      {(youtube || vimeo) && (
        <div style={{ marginBottom: 0 }}>
          <h2
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.7rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'var(--fg-muted)',
              marginBottom: '1.5rem',
            }}
          >
            Watch
          </h2>
          <YouTubeEmbed url={(youtube ?? vimeo)!} title={title} />
        </div>
      )}
    </div>
  )
}
