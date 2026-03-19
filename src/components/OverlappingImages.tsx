import { useState, useCallback } from 'react'

interface OverlappingImagesProps {
  images: string[]
  seed?: number
  /** When true: no hover interactivity, no float animation, no cursor change. */
  static?: boolean
  /** When static is true, whether the whole container is hovered to slightly fan out */
  hovered?: boolean
  /** view-transition-name applied to the top (index 0) card for page morph animations. */
  transitionName?: string
}

// Deterministic pseudo-random from a seed
function seededRandom(seed: number) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff
    return (s >>> 0) / 0xffffffff
  }
}

interface ImageOffset {
  rotate: number
  tx: number
  ty: number
  floatClass: string
}

const FLOAT_CLASSES = ['float-a', 'float-b', 'float-c']

function computeOffsets(images: string[], seed: number): ImageOffset[] {
  const rand = seededRandom(seed)
  return images.map((_, i) => {
    if (i === 0) {
      // The top/poster card is always perfectly upright and centered
      return { rotate: 0, tx: 0, ty: 0, floatClass: 'float-a' }
    }
    return {
      rotate: (rand() - 0.5) * 20,     // ±10 deg for non-poster cards
      tx:     (rand() - 0.5) * 50,     // ±25 px
      ty:     (rand() - 0.5) * 36,     // ±18 px
      floatClass: FLOAT_CLASSES[i % 3],
    }
  })
}

export default function OverlappingImages({ images, seed = 42, static: isStatic = false, hovered = false, transitionName }: OverlappingImagesProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const offsets = computeOffsets(images, seed)

  const handleEnter = useCallback((i: number) => { if (!isStatic) setHoveredIndex(i) }, [isStatic])
  const handleLeave = useCallback(() => { if (!isStatic) setHoveredIndex(null) }, [isStatic])

  const count = images.length || 1
  const containerH = Math.min(420, 260 + count * 30)

  return (
    <div
      style={{
        position: 'relative',
        height: `${containerH}px`,
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {images.map((src, i) => {
        const { rotate, tx, ty, floatClass } = offsets[i]
        const isHovered = !isStatic && hoveredIndex === i
        const isSiblingHovered = !isStatic && hoveredIndex !== null && !isHovered

        // Stack: last image rendered = highest z-index, but we want index 0 on top
        // So we reverse: highest zIndex for i=0
        const zIndex = isHovered ? 50 : (images.length - i)

        let currentTx = tx
        let currentTy = ty
        let currentRotate = rotate

        if (isStatic && hovered && i !== 0) {
          // slightly fan out non-poster images on hover
          currentTx = tx * 1.6
          currentTy = ty * 1.6
          currentRotate = rotate * 1.2
        }

        return (
          <div
            key={src + i}
            className={(!isStatic && !isHovered) ? floatClass : ''}
            onMouseEnter={() => handleEnter(i)}
            onMouseLeave={handleLeave}
            style={{
              position: 'absolute',
              width: 'clamp(180px, 45%, 260px)',
              aspectRatio: '4/5',
              cursor: isStatic ? 'default' : 'zoom-in',

              '--r': `${currentRotate}deg`,
              transform: isHovered
                ? `translate(${currentTx}px, ${currentTy}px) rotate(0deg) scale(1.08)`
                : `translate(${currentTx}px, ${currentTy}px) rotate(${currentRotate}deg) scale(${isSiblingHovered ? 0.96 : 1})`,

              zIndex,

              transition: `
                transform 0.65s cubic-bezier(0.34, 1.56, 0.64, 1),
                box-shadow 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94),
                filter 0.4s ease
              `,
              boxShadow: isHovered
                ? '0 24px 60px rgba(0,0,0,0.22)'
                : i === 0
                  ? '0 12px 32px rgba(0,0,0,0.14)'
                  : '0 6px 20px rgba(0,0,0,0.10)',
              filter: isSiblingHovered ? 'brightness(0.9)' : 'brightness(1)',
              borderRadius: '2px',
              overflow: 'hidden',
              ...(i === 0 && transitionName ? { viewTransitionName: transitionName } : {}),
            } as React.CSSProperties}
          >
            <img
              src={src}
              alt={`Image ${i + 1}`}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: isStatic ? 'none' : 'transform 0.65s cubic-bezier(0.34, 1.56, 0.64, 1)',
                transform: isHovered ? 'scale(1.05)' : 'scale(1)',
              }}
            />
          </div>
        )
      })}
    </div>
  )
}
