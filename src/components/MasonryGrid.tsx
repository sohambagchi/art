import { useState } from 'react'
import type { DigitalPiece } from '../lib/content'

interface MasonryGridProps {
  items: DigitalPiece[]
}

export default function MasonryGrid({ items }: MasonryGridProps) {
  return (
    <div
      style={{
        columns: 'var(--masonry-cols, 2)',
        gap: '1.5rem',
      }}
      className="masonry-grid"
    >
      <style>{`
        @media (min-width: 768px)  { .masonry-grid { --masonry-cols: 3; } }
        @media (min-width: 1280px) { .masonry-grid { --masonry-cols: 4; } }
      `}</style>
      {items.map((item, i) => (
        <MasonryItem key={item.slug + i} item={item} />
      ))}
    </div>
  )
}

function MasonryItem({ item }: { item: DigitalPiece }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      style={{
        breakInside: 'avoid',
        marginBottom: '1.5rem',
        display: 'block',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'zoom-in',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img
        src={item.images[0]?.src}
        alt={item.title}
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          transform: hovered ? 'scale(1.03)' : 'scale(1)',
          transition: 'transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        }}
      />

      {/* Hover caption */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0,0,0,0.55)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          padding: '1.25rem',
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        }}
      >
        <h3
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.1rem',
            fontWeight: 300,
            color: '#fff',
            marginBottom: '0.35rem',
          }}
        >
          {item.title}
        </h3>
        {item.description && (
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.75rem',
              color: 'rgba(255,255,255,0.7)',
              lineHeight: 1.5,
            }}
          >
            {item.description}
          </p>
        )}
      </div>
    </div>
  )
}
