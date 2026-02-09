import { useParams, Link } from 'react-router-dom'

export default function ArtistProfilePage() {
  const { artistId } = useParams()

  // Mock data for demonstration
  const artist = {
    id: parseInt(artistId || '1'),
    name: 'Elena Marchetti',
    statement: 'I work with oil on canvas to explore the quiet moments between day and night. My paintings capture the subtle transitions of light, the gentle conversation between shadow and luminosity that speaks to our deepest contemplative states.',
    artworks: [
      {
        id: 1,
        title: 'Evening Light No. 3',
        medium: 'Oil on canvas',
        dimensions: '24 × 30 inches',
        year: 2024,
        imageUrl: '/placeholder-artwork-1.jpg'
      },
      {
        id: 2,
        title: 'Morning Study',
        medium: 'Oil on canvas',
        dimensions: '18 × 24 inches',
        year: 2024,
        imageUrl: '/placeholder-artwork-2.jpg'
      },
      {
        id: 3,
        title: 'Silence Between',
        medium: 'Oil on canvas',
        dimensions: '30 × 40 inches',
        year: 2023,
        imageUrl: '/placeholder-artwork-3.jpg'
      },
    ]
  }

  return (
    <div className="min-h-screen bg-ivory">
      <header className="border-b border-stone/20">
        <div className="container mx-auto px-8 py-6">
          <div className="flex justify-between items-center">
            <Link to="/gallery" className="text-sm text-muted-gray hover:text-charcoal transition-colors">
              ← Back to gallery
            </Link>
            <Link to="/" className="text-2xl font-serif text-charcoal">
              Quiet Gallery
            </Link>
            <div className="w-20" /> {/* Spacer for centering */}
          </div>
        </div>
      </header>

      <main className="container mx-auto px-8 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Artist introduction */}
          <div className="mb-16 max-w-3xl">
            <h1 className="mb-6 text-charcoal">{artist.name}</h1>
            <p className="text-lg text-muted-gray leading-relaxed">
              {artist.statement}
            </p>
          </div>

          {/* Artworks grid */}
          <div className="grid gap-12 md:gap-16">
            {artist.artworks.map((artwork) => (
              <Link
                key={artwork.id}
                to={`/artwork/${artwork.id}`}
                className="block group"
              >
                <div className="grid md:grid-cols-2 gap-8 items-start">
                  {/* Artwork image placeholder */}
                  <div className="aspect-[4/3] bg-stone/10 border border-stone/20 group-hover:border-stone/40 transition-colors flex items-center justify-center">
                    <span className="text-muted-gray text-sm">
                      [{artwork.title}]
                    </span>
                  </div>
                  
                  {/* Artwork details */}
                  <div className="space-y-3">
                    <h2 className="text-2xl font-serif text-charcoal group-hover:text-stone transition-colors">
                      {artwork.title}
                    </h2>
                    <div className="space-y-1 text-muted-gray">
                      <p>{artwork.medium}</p>
                      <p>{artwork.dimensions}</p>
                      <p>{artwork.year}</p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}