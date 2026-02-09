import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      const success = await login(email, password)
      if (success) {
        navigate('/curator')
      } else {
        setError('Invalid email or password')
      }
    } catch (err) {
      setError('An error occurred. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-ivory flex items-center justify-center">
      <div className="w-full max-w-md px-8">
        <div className="text-center mb-8">
          <h1 className="mb-4 text-charcoal">Artist Access</h1>
          <p className="text-muted-gray">Your private curatorial space awaits.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-200">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-charcoal mb-2">
              Email address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={isLoading}
              className="w-full px-3 py-3 border border-stone/30 bg-ivory text-charcoal focus:border-stone focus:ring-1 focus:ring-stone transition-colors disabled:opacity-50"
              placeholder="your.email@example.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-charcoal mb-2">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={isLoading}
              className="w-full px-3 py-3 border border-stone/30 bg-ivory text-charcoal focus:border-stone focus:ring-1 focus:ring-stone transition-colors disabled:opacity-50"
              placeholder="Your password"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-charcoal text-ivory hover:bg-charcoal/90 transition-colors focus:ring-2 focus:ring-stone focus:ring-offset-2 focus:ring-offset-ivory disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Entering...' : 'Enter your workspace'}
          </button>
        </form>

        <div className="mt-8 text-center space-y-4">
          <div className="p-4 bg-stone/10 border border-stone/20">
            <p className="text-sm text-charcoal font-medium mb-2">Demo Access</p>
            <p className="text-sm text-muted-gray">
              Email: artist@example.com<br />
              Password: password
            </p>
          </div>
          
          <p className="text-sm text-muted-gray">
            New to the gallery?{' '}
            <a href="/register" className="text-charcoal hover:text-stone underline">
              Request access
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}