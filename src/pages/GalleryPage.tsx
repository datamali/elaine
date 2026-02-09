import { Link } from 'react-router-dom'

export default function GalleryPage() {
  // Mock data for demonstration
  const artists = [
    { id: 1, name: 'Elena Marchetti', artworkCount: 12 },
    { id: 2, name: 'David Chen', artworkCount: 8 },
    { id: 3, name: 'Sofia Andersson', artworkCount: 15 },
  ]

  return (
    <div className="min-h-screen bg-ivory">
      <header className="border-b border-stone/20">
        <div className="container mx-auto px-8 py-6">
          <div className="flex justify-between items-center">
            <Link to="/" className="text-2xl font-serif text-charcoal">
              Quiet Gallery
            </Link>
            <Link 
              to="/login" 
              className="text-sm text-muted-gray hover:text-charcoal transition-colors"
            >
              Artist access
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-8 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12 text-center">
            <h1 className="mb-6 text-charcoal">Featured Artists</h1>
            <p className="text-lg text-muted-gray max-w-2xl mx-auto">
              Discover the work of painters who share their vision through this quiet space.
              Each artist's room offers an intimate view into their creative world.
            </p>
          </div>

          <div className="grid gap-8 md:gap-12">
            {artists.map((artist) => (
              <Link
                key={artist.id}
                to={`/artist/${artist.id}`}
                className="block group"
              >
                <div className="border border-stone/20 p-8 hover:border-stone/40 transition-colors">
                  <div className="flex justify-between items-start">
                    <div>
                      <h2 className="text-2xl font-serif text-charcoal group-hover:text-stone transition-colors">
                        {artist.name}
                      </h2>
                      <p className="mt-2 text-muted-gray">
                        {artist.artworkCount} {artist.artworkCount === 1 ? 'work' : 'works'} on display
                      </p>
                    </div>
                    <span className="text-sm text-muted-gray group-hover:text-charcoal transition-colors">
                      View exhibition →
                    </span>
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