import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
    window.scrollTo(0, 0)
  }, [location.pathname])

  const navLinks = [
    { label: 'Fasal Rog', to: '/disease' },
    { label: 'Mandi Bhav', to: '/mandi' },
    { label: 'Mausam', to: '/weather' },
    { label: 'Yojana', to: '/schemes' },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'shadow-lg shadow-soil-dark/10' : ''
      }`}
      style={{
        backgroundColor: '#FEFCF8',
        borderBottom: '1px solid #E8D5A3',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 text-xl font-bold tracking-tight"
            style={{ color: '#3D2B1F' }}
          >
            <span className="text-2xl">🌾</span>
            <span>KisanMitra AI</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="text-sm font-medium transition-colors duration-200 hover:opacity-80 relative pb-1"
                style={{
                  color: isActive(link.to) ? '#4A7C4E' : '#6B4226',
                  borderBottom: isActive(link.to) ? '2px solid #4A7C4E' : '2px solid transparent',
                }}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/disease"
              className="px-5 py-2.5 text-sm font-semibold text-white rounded-xl transition-all duration-200 hover:scale-105 active:scale-95"
              style={{ backgroundColor: '#4A7C4E' }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#6BA368')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#4A7C4E')}
            >
              Abhi Try Karein
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg transition-colors duration-200"
            style={{ color: '#3D2B1F' }}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        }`}
        style={{ backgroundColor: '#FEFCF8', borderTop: '1px solid #E8D5A3' }}
      >
        <div className="px-4 py-4 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="block py-2 px-3 text-sm font-medium rounded-lg transition-colors duration-200"
              style={{
                color: isActive(link.to) ? '#4A7C4E' : '#6B4226',
                backgroundColor: isActive(link.to) ? 'rgba(74, 124, 78, 0.08)' : 'transparent',
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/disease"
            className="block text-center py-2.5 px-5 text-sm font-semibold text-white rounded-xl transition-all duration-200"
            style={{ backgroundColor: '#4A7C4E' }}
          >
            Abhi Try Karein
          </Link>
        </div>
      </div>
    </nav>
  )
}
