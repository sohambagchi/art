import CategoryCard from '../components/CategoryCard'
import { sculptures, paintings, digital, stage, screen } from '../lib/content'

const CATEGORIES = [
  {
    to: '/sculptures',
    title: 'Sculptures',
    image: sculptures[0]?.poster ?? sculptures[0]?.images[0]?.src ?? '/content/images/placeholder.jpg',
    count: sculptures.length,
  },
  {
    to: '/paintings',
    title: 'Paintings',
    image: paintings[0]?.poster ?? paintings[0]?.images[0]?.src ?? '/content/images/placeholder.jpg',
    count: paintings.length,
  },
  {
    to: '/digital',
    title: 'Digital',
    image: digital[0]?.images[0]?.src ?? '/content/images/placeholder.jpg',
    count: digital.length,
  },
  {
    to: '/stage',
    title: 'Stage',
    image: stage[0]?.poster ?? stage[0]?.images[0]?.src ?? '/content/images/placeholder.jpg',
    count: stage.length,
  },
  {
    to: '/screen',
    title: 'Screen',
    image: screen[0]?.poster ?? screen[0]?.images[0]?.src ?? '/content/images/placeholder.jpg',
    count: screen.length,
  },
]

export default function Home() {
  return (
    <div>
      {/* Hero tagline */}
      <div style={{ marginBottom: '4rem', maxWidth: '52ch' }}>
        <h1
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            fontWeight: 300,
            color: 'var(--fg)',
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
            marginBottom: '1rem',
          }}
        >
          Work across
          <br />
          <em>forms</em> and <em>media</em>
        </h1>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.95rem',
            color: 'var(--fg-muted)',
            lineHeight: 1.7,
          }}
        >
          An ongoing collection of sculptures, paintings, digital prints,
          stage productions, and film work.
        </p>
      </div>

      {/* Category grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1.5rem',
        }}
      >
        {CATEGORIES.map((cat) => (
          <CategoryCard key={cat.to} {...cat} />
        ))}
      </div>
    </div>
  )
}
