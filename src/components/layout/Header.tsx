import { Link } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'

interface HeaderProps {
  showBackToGallery?: boolean
}

export default function Header({ showBackToGallery = false }: HeaderProps) {
  const { isAuthenticated } = useAuth()

  return (
    <header className="border-b border-stone/20">
      <div className="container mx-auto px-8 py-6">
        <div className="flex justify-between items-center">
          {showBackToGallery ? (
            <Link 
              to="/gallery" 
              className="text-sm text-muted-gray hover:text-charcoal transition-colors"
            >
              ← Back to gallery
            </Link>
          ) : (
            <div />
          )}
          
          <Link to="/" className="text-2xl font-serif text-charcoal">
            Quiet Gallery
          </Link>
          
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <Link 
                to="/curator" 
                className="text-sm text-muted-gray hover:text-charcoal transition-colors"
              >
                Curator's desk
              </Link>
            ) : (
              <Link 
                to="/login" 
                className="text-sm text-muted-gray hover:text-charcoal transition-colors"
              >
                Artist access
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}