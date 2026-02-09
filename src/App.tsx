import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import HomePage from './pages/HomePage'
import GalleryPage from './pages/GalleryPage'
import LoginPage from './pages/LoginPage'
import ArtistProfilePage from './pages/ArtistProfilePage'
import CuratorDeskPage from './pages/CuratorDeskPage'

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/artist/:artistId" element={<ArtistProfilePage />} />
          <Route 
            path="/curator" 
            element={
              <ProtectedRoute>
                <CuratorDeskPage />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App