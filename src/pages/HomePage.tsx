import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-ivory">
      <div className="container mx-auto px-8 py-16 md:py-24">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="mb-8 text-charcoal">
            Quiet Gallery
          </h1>
          
          <div className="mb-12 space-y-6">
            <p className="text-xl text-muted-gray leading-relaxed">
              A sanctuary for painters and those who cherish their work.
            </p>
            <p className="text-lg text-muted-gray">
              Here, art exists in tranquil spaces, free from noise and urgency.
              Each piece is presented with the reverence it deserves.
            </p>
          </div>

          <Link 
            to="/gallery" 
            className="inline-block px-8 py-4 text-lg bg-transparent border border-stone text-charcoal hover:bg-stone/10 transition-all duration-300 focus:ring-2 focus:ring-stone focus:ring-offset-2 focus:ring-offset-ivory"
          >
            Enter the gallery
          </Link>
        </div>
      </div>
    </div>
  )
}