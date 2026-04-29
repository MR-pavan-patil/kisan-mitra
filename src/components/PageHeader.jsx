import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export default function PageHeader({ title, subtitle, badge, breadcrumbs = [] }) {
  return (
    <div className="pt-24 pb-8 px-4" style={{ backgroundColor: '#F5EDD8' }}>
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb */}
        {breadcrumbs.length > 0 && (
          <nav className="flex items-center gap-1.5 text-sm mb-4 flex-wrap">
            <Link
              to="/"
              className="font-medium transition-colors duration-200 hover:opacity-80"
              style={{ color: '#4A7C4E' }}
            >
              Home
            </Link>
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className="flex items-center gap-1.5">
                <ChevronRight size={14} style={{ color: '#C49A6C' }} />
                {crumb.to ? (
                  <Link
                    to={crumb.to}
                    className="font-medium transition-colors duration-200 hover:opacity-80"
                    style={{ color: '#4A7C4E' }}
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="font-medium" style={{ color: '#6B4226' }}>
                    {crumb.label}
                  </span>
                )}
              </span>
            ))}
          </nav>
        )}

        {/* Title */}
        <h1
          className="text-3xl sm:text-4xl font-extrabold mb-3"
          style={{ color: '#3D2B1F' }}
        >
          {title}
        </h1>

        {/* Subtitle */}
        {subtitle && (
          <p
            className="text-base sm:text-lg max-w-2xl leading-relaxed mb-4"
            style={{ color: '#6B4226' }}
          >
            {subtitle}
          </p>
        )}

        {/* Badge */}
        {badge && (
          <span
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold"
            style={{
              backgroundColor: 'rgba(143, 186, 116, 0.2)',
              color: '#4A7C4E',
              border: '1px solid rgba(143, 186, 116, 0.3)',
            }}
          >
            {badge}
          </span>
        )}
      </div>
    </div>
  )
}
