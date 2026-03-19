import { Link } from 'react-router-dom'
import { useState } from 'react'

interface CategoryCardProps {
  to: string
  title: string
  image: string
  count?: number
}

export default function CategoryCard({ to, title, image, count }: CategoryCardProps) {
  const [hovered, setHovered] = useState(false)

  return (
    <Link
      to={to}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'block',
        position: 'relative',
        overflow: 'hidden',
        aspectRatio: '3/4',
        cursor: 'pointer',
      }}
    >
      {/* Image */}
      <img
        src={image}
        alt={title}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: hovered ? 'scale(1.04)' : 'scale(1)',
          transition: 'transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          filter: hovered ? 'brightness(0.85)' : 'brightness(0.75)',
        }}
      />

      {/* Overlay gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%)',
        }}
      />

      {/* Text */}
      <div
        style={{
          position: 'absolute',
          bottom: '1.5rem',
          left: '1.5rem',
          right: '1.5rem',
        }}
      >
        <h2
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.4rem, 2.5vw, 2rem)',
            fontWeight: 300,
            color: '#fff',
            letterSpacing: '-0.02em',
            transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
            transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
          }}
        >
          {title}
        </h2>
        {count !== undefined && (
          <span
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.7rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.6)',
            }}
          >
            {count} {count === 1 ? 'piece' : 'pieces'}
          </span>
        )}
      </div>
    </Link>
  )
}
