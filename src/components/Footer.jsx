export default function Footer() {
  const quickLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'Features', href: '#features' },
    { label: 'Demo', href: '#demo' },
    { label: 'How it Works', href: '#howItWorks' },
  ]

  return (
    <footer style={{ backgroundColor: '#3D2B1F' }}>
      <div className="max-w-6xl mx-auto px-4 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 items-start">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 text-xl font-bold text-white mb-3">
              <span className="text-2xl">🌾</span>
              <span>KisanMitra AI</span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Kisan ka Saathi, Har Pal
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:text-center">
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Quick Links</h4>
            <div className="flex flex-wrap md:justify-center gap-x-6 gap-y-2">
              {quickLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm transition-colors duration-200"
                  style={{ color: 'rgba(255,255,255,0.6)' }}
                  onMouseEnter={(e) => (e.target.style.color = '#8FBA74')}
                  onMouseLeave={(e) => (e.target.style.color = 'rgba(255,255,255,0.6)')}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Made with love */}
          <div className="md:text-right">
            <p className="text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Made with <span className="text-red-400">❤️</span> for Indian Farmers
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="max-w-6xl mx-auto px-4 py-5">
          <p className="text-center text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>
            © 2025 KisanMitra AI — Bilkul Free, Hamesha
          </p>
        </div>
      </div>
    </footer>
  )
}
