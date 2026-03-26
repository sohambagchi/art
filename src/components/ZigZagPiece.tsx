import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { CarouselImage } from '../lib/content'
import OverlappingImages from './OverlappingImages'

interface Piece {
  slug: string
  title: string
  description: string
  images: CarouselImage[]
  poster?: string
}

interface ZigZagPieceProps {
  piece: Piece
  index: number
  showPoster?: boolean
  category: 'sculptures' | 'paintings' | 'stage' | 'screen'
}

// Deterministic bounded offset from index
function getOffset(index: number): { x: number; y: number } {
  const r1 = Math.sin(index * 2.17) * 0.5 + 0.5
  const r2 = Math.cos(index * 3.31) * 0.5 + 0.5
  return {
    x: (r1 - 0.5) * 40,
    y: (r2 - 0.5) * 32,
  }
}

export default function ZigZagPiece({ piece, index, showPoster, category }: ZigZagPieceProps) {
  const isEven = index % 2 === 0
  const offset = getOffset(index)
  const href = `/${category}/${piece.slug}`
  const [hovered, setHovered] = useState(false)

  // Build image list: poster first (index 0 = perfectly upright), then rest
  let images = showPoster && piece.poster
    ? [piece.poster, ...piece.images.map(img => img.src)]
    : piece.images.map(img => img.src)

  if (category === 'sculptures') {
    const getThumbnailUrl = (src: string) => {
      // e.g. /content/images/sculptures/image.jpg -> /content/images/sculptures/image-thumb.webp
      if (src.includes('-thumb.')) return src;
      return src.replace(/\.(jpg|jpeg|png|webp)$/i, '-thumb.webp');
    }
    images = images.map(src => getThumbnailUrl(src))
  }

  // Unique transition name for this piece's poster element (matched in PieceDetailLayout)
  const transitionName = `poster-${category}-${piece.slug}`

  return (
    <Link
      to={href}
      viewTransition
      style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <article
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '4rem',
          alignItems: 'center',
          marginBottom: '10rem',
          direction: isEven ? 'ltr' : 'rtl',
          cursor: 'pointer',
        }}
      >
        {/* Text block */}
        <div style={{ direction: 'ltr' }}>
          <span
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.7rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'var(--fg-muted)',
              display: 'block',
              marginBottom: '0.75rem',
              transition: 'color 0.3s ease',
            }}
          >
            {String(index + 1).padStart(2, '0')}
          </span>

          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.8rem, 3vw, 2.8rem)',
              fontWeight: 300,
              color: 'var(--fg)',
              marginBottom: '1.25rem',
              lineHeight: 1.1,
              transition: 'opacity 0.3s ease',
              opacity: hovered ? 0.6 : 1,
            }}
          >
            {piece.title}
          </h2>

          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.95rem',
              lineHeight: 1.8,
              color: 'var(--fg-muted)',
              maxWidth: '38ch',
            }}
          >
            {piece.description}
          </p>
        </div>

        {/* Images block — hover: fan out the stack cards */}
        <div
          style={{
            direction: 'ltr',
            transform: hovered
              ? `translate(${offset.x}px, ${offset.y - 8}px)`
              : `translate(${offset.x}px, ${offset.y}px)`,
            transition: 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
          }}
        >
          <OverlappingImages
            images={images}
            seed={index * 137 + 42}
            static
            hovered={hovered}
            transitionName={transitionName}
          />
        </div>
      </article>
    </Link>
  )
}
