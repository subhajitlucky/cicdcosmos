import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { Navbar } from './components/layout/Navbar'
import { Sidebar } from './components/layout/Sidebar'
import { Footer } from './components/layout/Footer'
import { Home } from './pages/Home'
import { ConceptMap } from './pages/ConceptMap'
import { ConceptDetail } from './pages/ConceptDetail'
import { PipelineLab } from './pages/PipelineLab'

function AppContent() {
  const location = useLocation()
  const isFullWidthPage = location.pathname.startsWith('/concepts') || location.pathname === '/' || location.pathname === '/lab'

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex">
        {!isFullWidthPage && <Sidebar />}
        <main className={`flex-1 px-6 md:px-12 py-8 md:py-12`}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/concepts" element={<ConceptMap />} />
            <Route path="/concepts/:slug" element={<ConceptDetail />} />
            <Route path="/lab" element={<PipelineLab />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  )
}

export default App
