import { useEffect, useRef, useState } from 'react'

const features = [
  {
    icon: '🔬',
    title: 'Fasal Rog Detector',
    desc: 'Apni fasal ki photo khicho. AI turant batayega kya bimari hai aur kya ilaaj karna hai. Hindi mein.',
    tag: 'Claude Vision AI',
    accent: '#4A7C4E',
    accentBg: 'rgba(74, 124, 78, 0.1)',
  },
  {
    icon: '📊',
    title: 'Live Mandi Bhav',
    desc: 'Aaj ka sahi bhav dekho apne ilake ka. AI batayega — aaj becho ya kal tak ruko?',
    tag: 'data.gov.in',
    accent: '#C49A6C',
    accentBg: 'rgba(196, 154, 108, 0.15)',
  },
  {
    icon: '☁️',
    title: '7 Din ki Mausam Salah',
    desc: 'Mausam dekh ke AI batayega — kab bao, kab spray karo, kab kaato. Bilkul personal plan.',
    tag: 'Open-Meteo',
    accent: '#4A7C9E',
    accentBg: 'rgba(74, 124, 158, 0.1)',
  },
  {
    icon: '📋',
    title: 'Sarkar Yojana Finder',
    desc: 'PM Kisan, Fasal Bima, KCC — kaun si scheme ke liye eligible ho? Seedha apply link bhi milega.',
    tag: 'data.gov.in',
    accent: '#7C4A7C',
    accentBg: 'rgba(124, 74, 124, 0.1)',
  },
]

function FeatureCard({ feature, index }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className="feature-card rounded-2xl p-6 sm:p-8 cursor-pointer"
      style={{
        backgroundColor: '#FEFCF8',
        border: '1px solid #E8D5A3',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(30px)',
        transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.15}s`,
      }}
    >
      {/* Icon */}
      <div
        className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-5"
        style={{ backgroundColor: feature.accentBg }}
      >
        {feature.icon}
      </div>

      {/* Title */}
      <h3
        className="text-lg sm:text-xl font-bold mb-3"
        style={{ color: '#3D2B1F' }}
      >
        {feature.title}
      </h3>

      {/* Description */}
      <p
        className="text-sm sm:text-base leading-relaxed mb-5"
        style={{ color: '#6B4226' }}
      >
        {feature.desc}
      </p>

      {/* Tag */}
      <span
        className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold"
        style={{
          backgroundColor: 'rgba(143, 186, 116, 0.2)',
          color: '#4A7C4E',
          border: '1px solid rgba(143, 186, 116, 0.3)',
        }}
      >
        {feature.tag}
      </span>
    </div>
  )
}

export default function FeaturesGrid() {
  return (
    <section id="features" className="py-16 sm:py-24 px-4" style={{ backgroundColor: '#F5EDD8' }}>
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4"
            style={{ color: '#3D2B1F' }}
          >
            Kya Kya Kar Sakte Ho?
          </h2>
          <p
            className="text-base sm:text-lg font-medium"
            style={{ color: '#6B4226' }}
          >
            Ek platform, sab kuch
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
