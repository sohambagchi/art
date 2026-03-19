import { useState, useCallback } from 'react'
import type { CarouselImage } from '../lib/content'

interface PieceCarouselProps {
  images: CarouselImage[]
  seed?: number
}

// Deterministic pseudo-random
function seededRandom(seed: number) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff
    return (s >>> 0) / 0xffffffff
  }
}

interface CardProps {
  src: string
  alt?: string
  depth: number        // 0 = top, 1 = second, 2 = third…
  total: number
  rotation: number
  isAnimatingOut: boolean
  isAnimatingIn: boolean
  direction: 'next' | 'prev' | null
}

function CarouselCard({ src, alt, depth, total, rotation, isAnimatingOut, isAnimatingIn, direction }: CardProps) {
  const isTop = depth === 0

  // Determine visual state
  let scale = 1 - depth * 0.04
  let opacity = isTop ? 1 : Math.max(0.25, 0.7 - depth * 0.15)
  let translateY = depth * -6
  let translateX = 0
  let rotate = isTop ? 0 : rotation
  let zIndex = total - depth

  // Animate-out: top card flies away
  if (isTop && isAnimatingOut) {
    if (direction === 'next') {
      translateY = 40
      opacity = 0
      scale = 0.88
      rotate = rotation * 0.5
    } else {
      translateY = -40
      opacity = 0
      scale = 0.88
    }
  }

  // Animate-in: the new top card rises from below
  if (isTop && isAnimatingIn) {
    translateY = -20
    opacity = 0.3
    scale = 0.92
  }

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        transformOrigin: 'center bottom',
        transform: `translateX(${translateX}px) translateY(${translateY}px) rotate(${rotate}deg) scale(${scale})`,
        opacity,
        zIndex,
        transition: 'transform 0.55s cubic-bezier(0.34, 1.2, 0.64, 1), opacity 0.45s ease',
        borderRadius: '2px',
        overflow: 'hidden',
        boxShadow: isTop
          ? '0 16px 48px rgba(0,0,0,0.16)'
          : `0 ${4 + depth * 2}px ${12 + depth * 6}px rgba(0,0,0,${0.06 + depth * 0.02})`,
        pointerEvents: 'none',
      }}
    >
      <img
        src={src}
        alt={alt ?? `Image ${depth + 1}`}
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
      />
      {/* Frost overlay for non-top cards */}
      {!isTop && (
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'var(--bg)',
          opacity: Math.min(0.5, depth * 0.18),
          transition: 'opacity 0.45s ease',
        }} />
      )}
    </div>
  )
}

const ChevronLeft = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6"></polyline>
  </svg>
)

const ChevronRight = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6"></polyline>
  </svg>
)

export default function PieceCarousel({ images, seed = 42 }: PieceCarouselProps) {
  const [order, setOrder] = useState(() => images.map((_, i) => i))
  const [animState, setAnimState] = useState<{ active: boolean; direction: 'next' | 'prev' }>({ active: false, direction: 'next' })

  // Pre-compute a stable rotation for each image index
  const rand = seededRandom(seed)
  const rotations = images.map((_, i) => i === 0 ? 0 : (rand() - 0.5) * 14)

  const cycle = useCallback((dir: 'next' | 'prev') => {
    if (animState.active) return
    setAnimState({ active: true, direction: dir })

    setTimeout(() => {
      setOrder(prev => {
        if (dir === 'next') {
          // Move top → bottom
          return [...prev.slice(1), prev[0]]
        } else {
          // Move bottom → top
          return [prev[prev.length - 1], ...prev.slice(0, prev.length - 1)]
        }
      })
      setAnimState({ active: false, direction: dir })
    }, 350)
  }, [animState.active])

  if (images.length === 0) return null
  
  const currentImage = images[order[0]]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
      <style>{`
        .carousel-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 100;
          width: 3.25rem;
          height: 3.25rem;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.4);
          background: rgba(255, 255, 255, 0.7);
          color: #111;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 8px 32px rgba(0,0,0,0.12);
          transition: all 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }
        .carousel-btn:hover {
          background: rgba(255, 255, 255, 0.95);
          transform: translateY(-50%) scale(1.08);
          box-shadow: 0 12px 40px rgba(0,0,0,0.18);
        }
        .carousel-btn:active {
          transform: translateY(-50%) scale(0.96);
        }
        .carousel-btn.disabled {
          opacity: 0.5;
          cursor: default;
          pointer-events: none;
        }
        :root[data-theme="dark"] .carousel-btn {
          background: rgba(20,20,20,0.65);
          color: #fff;
          border-color: rgba(255,255,255,0.1);
        }
        :root[data-theme="dark"] .carousel-btn:hover {
          background: rgba(45,45,45,0.85);
        }
      `}</style>

      <div style={{ position: 'relative', width: '100%', maxWidth: '520px' }}>
        {/* Left button */}
        {images.length > 1 && (
          <button
            onClick={() => cycle('prev')}
            className={`carousel-btn ${animState.active ? 'disabled' : ''}`}
            style={{ left: '-1.5rem' }}
            aria-label="Previous image"
          >
            <ChevronLeft />
          </button>
        )}

        {/* Stack */}
        <div style={{
          position: 'relative',
          width: 'clamp(220px, 42vw, 420px)',
          aspectRatio: '4/5',
          margin: '0 auto',
        }}>
          {order.map((imgIdx, depth) => (
            <CarouselCard
              key={imgIdx}
              src={images[imgIdx].src}
              alt={images[imgIdx].caption}
              depth={depth}
              total={images.length}
              rotation={rotations[imgIdx]}
              isAnimatingOut={depth === 0 && animState.active}
              isAnimatingIn={false}
              direction={animState.active ? animState.direction : null}
            />
          ))}
        </div>

        {/* Right button */}
        {images.length > 1 && (
          <button
            onClick={() => cycle('next')}
            className={`carousel-btn ${animState.active ? 'disabled' : ''}`}
            style={{ right: '-1.5rem' }}
            aria-label="Next image"
          >
            <ChevronRight />
          </button>
        )}
      </div>

      {/* Caption block letters below image */}
      {currentImage.caption && (
        <div style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.85rem',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          color: 'var(--fg)',
          marginTop: '-0.5rem',
          textAlign: 'center',
          maxWidth: '80%',
          lineHeight: 1.5,
        }}>
          {currentImage.caption}
        </div>
      )}

      {/* Dot indicators */}
      {images.length > 1 && (
        <div style={{ display: 'flex', gap: '0.4rem' }}>
          {images.map((_, idx) => {
            const isActive = idx === order[0];
            return (
              <div
                key={idx}
                style={{
                  width: isActive ? '1.5rem' : '0.35rem',
                  height: '0.35rem',
                  borderRadius: '1rem',
                  background: isActive ? 'var(--fg)' : 'var(--border)',
                  transition: 'all 0.35s var(--transition-spring)',
                }}
              />
            )
          })}
        </div>
      )}
    </div>
  )
}
