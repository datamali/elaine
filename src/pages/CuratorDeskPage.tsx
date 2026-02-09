import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'

export default function CuratorDeskPage() {
  const [activeTab, setActiveTab] = useState<'add' | 'manage' | 'published'>('add')
  const { logout, user } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  // Mock data for demonstration
  const publishedWorks = [
    { id: 1, title: 'Evening Light No. 3', status: 'Published', year: 2024 },
    { id: 2, title: 'Morning Study', status: 'Published', year: 2024 },
    { id: 3, title: 'Silence Between', status: 'Draft', year: 2023 },
  ]

  return (
    <div className="min-h-screen bg-ivory">
      <header className="border-b border-stone/20">
        <div className="container mx-auto px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-serif text-charcoal">Curator's Desk</h1>
              <p className="text-sm text-muted-gray mt-1">Welcome back, {user?.name}</p>
            </div>
            <button 
              onClick={handleLogout}
              className="text-sm text-muted-gray hover:text-charcoal transition-colors"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <nav className="border-b border-stone/20">
        <div className="container mx-auto px-8">
          <div className="flex space-x-8">
            {[
              { id: 'add', label: 'Add New Work' },
              { id: 'manage', label: 'Manage Collection' },
              { id: 'published', label: 'Published Works' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-4 text-sm border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-stone text-charcoal'
                    : 'border-transparent text-muted-gray hover:text-charcoal'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-8 py-12">
        <div className="max-w-4xl mx-auto">
          {activeTab === 'add' && <AddArtworkForm />}
          {activeTab === 'manage' && <ManageCollection />}
          {activeTab === 'published' && (
            <PublishedWorks works={publishedWorks} />
          )}
        </div>
      </main>
    </div>
  )
}

function AddArtworkForm() {
  const [formData, setFormData] = useState({
    title: '',
    medium: '',
    dimensions: '',
    year: new Date().getFullYear(),
    notes: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Adding artwork:', formData)
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-serif text-charcoal mb-4">Add a new work to the collection</h2>
        <p className="text-muted-gray">
          Each piece deserves careful cataloging. Take your time to document this work thoughtfully.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-charcoal mb-2">
              Title *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3 py-3 border border-stone/30 bg-ivory text-charcoal focus:border-stone"
              placeholder="The work's title"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-charcoal mb-2">
              Year *
            </label>
            <input
              type="number"
              value={formData.year}
              onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) })}
              className="w-full px-3 py-3 border border-stone/30 bg-ivory text-charcoal focus:border-stone"
              required
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-charcoal mb-2">
              Medium *
            </label>
            <input
              type="text"
              value={formData.medium}
              onChange={(e) => setFormData({ ...formData, medium: e.target.value })}
              className="w-full px-3 py-3 border border-stone/30 bg-ivory text-charcoal focus:border-stone"
              placeholder="Oil on canvas, Watercolor, etc."
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-charcoal mb-2">
              Dimensions
            </label>
            <input
              type="text"
              value={formData.dimensions}
              onChange={(e) => setFormData({ ...formData, dimensions: e.target.value })}
              className="w-full px-3 py-3 border border-stone/30 bg-ivory text-charcoal focus:border-stone"
              placeholder="24 × 30 inches"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-charcoal mb-2">
            Artist's notes
          </label>
          <textarea
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            rows={4}
            className="w-full px-3 py-3 border border-stone/30 bg-ivory text-charcoal focus:border-stone"
            placeholder="Optional notes about this work, your process, or intention..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-charcoal mb-2">
            Artwork image
          </label>
          <div className="border-2 border-dashed border-stone/30 p-8 text-center">
            <p className="text-muted-gray">
              Drop your image here, or click to select
            </p>
            <p className="text-sm text-muted-gray mt-2">
              High quality images recommended (JPG, PNG)
            </p>
          </div>
        </div>

        <div className="flex justify-end space-x-4">
          <button
            type="button"
            className="px-6 py-3 text-muted-gray hover:text-charcoal transition-colors"
          >
            Save as draft
          </button>
          <button
            type="submit"
            className="px-6 py-3 bg-charcoal text-ivory hover:bg-charcoal/90 transition-colors"
          >
            Add to collection
          </button>
        </div>
      </form>
    </div>
  )
}

function ManageCollection() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-serif text-charcoal mb-4">Manage your collection</h2>
        <p className="text-muted-gray">
          Review and organize your works. You can edit details, update images, or remove pieces at any time.
        </p>
      </div>
      
      <div className="text-center py-12 text-muted-gray">
        <p>Collection management features coming soon.</p>
      </div>
    </div>
  )
}

function PublishedWorks({ works }: { works: any[] }) {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-serif text-charcoal mb-4">Published works</h2>
        <p className="text-muted-gray">
          These pieces are currently visible in your public gallery exhibition.
        </p>
      </div>

      <div className="space-y-4">
        {works.map((work) => (
          <div key={work.id} className="border border-stone/20 p-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-xl font-serif text-charcoal">{work.title}</h3>
                <p className="text-muted-gray">{work.year}</p>
              </div>
              <div className="flex items-center space-x-4">
                <span className={`text-sm px-3 py-1 rounded-full ${
                  work.status === 'Published' 
                    ? 'bg-stone/20 text-charcoal' 
                    : 'bg-muted-gray/20 text-muted-gray'
                }`}>
                  {work.status}
                </span>
                <button className="text-sm text-muted-gray hover:text-charcoal transition-colors">
                  Edit
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}