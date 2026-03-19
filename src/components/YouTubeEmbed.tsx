interface YouTubeEmbedProps {
  url: string
  title?: string
}

function extractVideoId(url: string): string | null {
  const patterns = [
    /youtu\.be\/([^?&]+)/,
    /youtube\.com\/watch\?v=([^&]+)/,
    /youtube\.com\/embed\/([^?&]+)/,
  ]
  for (const pattern of patterns) {
    const m = url.match(pattern)
    if (m) return m[1]
  }
  return null
}

export default function YouTubeEmbed({ url, title = 'Video' }: YouTubeEmbedProps) {
  const videoId = extractVideoId(url)
  if (!videoId) return null

  return (
    <div
      style={{
        position: 'relative',
        paddingBottom: '56.25%',  // 16:9
        height: 0,
        overflow: 'hidden',
        background: '#000',
      }}
    >
      <iframe
        src={`https://www.youtube.com/embed/${videoId}`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          border: 'none',
        }}
      />
    </div>
  )
}
