import yaml from 'js-yaml'

// ── Types ──────────────────────────────────────────────────────────────────

export interface CarouselImage {
  src: string
  caption?: string
}

export interface SculpturePiece {
  slug: string
  title: string
  description: string
  poster?: string
  images: CarouselImage[]
}

export interface PaintingPiece {
  slug: string
  title: string
  description: string
  poster?: string
  images: CarouselImage[]
}

export interface DigitalPiece {
  slug: string
  title: string
  description: string
  images: CarouselImage[]
}

export interface StagePiece {
  slug: string
  title: string
  description: string
  poster: string
  images: CarouselImage[]
  youtube?: string
  vimeo?: string
}

export interface ScreenPiece {
  slug: string
  title: string
  description: string
  poster: string
  images: CarouselImage[]
  youtube?: string
  vimeo?: string
}

// ── Slug helper ────────────────────────────────────────────────────────────

function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

// ── Generic YAML loader ────────────────────────────────────────────────────

function loadCategory<T extends { title: string }>(
  modules: Record<string, unknown>
): (T & { slug: string })[] {
  return Object.values(modules).map((raw) => {
    const data = yaml.load(raw as string) as T
    return { ...data, slug: slugify(data.title) }
  })
}

// ── Glob imports ───────────────────────────────────────────────────────────

const sculptureModules = import.meta.glob('/content/sculptures/*.yml', {
  eager: true,
  query: '?raw',
  import: 'default',
})

const paintingModules = import.meta.glob('/content/paintings/*.yml', {
  eager: true,
  query: '?raw',
  import: 'default',
})

const digitalModules = import.meta.glob('/content/digital/*.yml', {
  eager: true,
  query: '?raw',
  import: 'default',
})

const stageModules = import.meta.glob('/content/stage/*.yml', {
  eager: true,
  query: '?raw',
  import: 'default',
})

const screenModules = import.meta.glob('/content/screen/*.yml', {
  eager: true,
  query: '?raw',
  import: 'default',
})

// ── Public accessors ──────────────────────────────────────────────────────

export const sculptures = loadCategory<SculpturePiece>(sculptureModules)
export const paintings  = loadCategory<PaintingPiece>(paintingModules)
export const digital    = loadCategory<DigitalPiece>(digitalModules)
export const stage      = loadCategory<StagePiece>(stageModules)
export const screen     = loadCategory<ScreenPiece>(screenModules)
