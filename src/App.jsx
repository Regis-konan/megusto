// src/App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState, useCallback } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Loader from './components/Loader'
import Home from './pages/Home'
import Menu from './pages/Menu'
import About from './pages/About'
import Contact from './pages/Contact'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [loaderComplete, setLoaderComplete] = useState(false)

  const handleLoaderComplete = useCallback(() => {
    setLoaderComplete(true)
    setTimeout(() => setLoading(false), 300)
  }, [])

  return (
    <ThemeProvider>
      {loading || !loaderComplete ? (
        <Loader onComplete={handleLoaderComplete} />
      ) : (
        <BrowserRouter>
          <Navbar />
          <main className="min-h-screen">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/a-propos" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
          <Footer />
        </BrowserRouter>
      )}
    </ThemeProvider>
  )
}