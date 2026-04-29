import { useEffect, useRef, useState } from 'react'

function AnimatedCounter({ end, duration = 2000, suffix = '' }) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true)
        }
      },
      { threshold: 0.5 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [started])

  useEffect(() => {
    if (!started) return

    let startTime = null
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * end))
      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }
    requestAnimationFrame(animate)
  }, [started, end, duration])

  return (
    <span ref={ref}>
      {count.toLocaleString('en-IN')}{suffix}
    </span>
  )
}

export default function StatsBar() {
  const stats = [
    { number: 50000, suffix: '+', label: 'Kisano ne try kiya' },
    { number: 95, suffix: '%', label: 'Sahi disease detection' },
    { number: 28, suffix: '', label: 'States covered' },
    { number: 100, suffix: '%', label: 'Bilkul Free' },
  ]

  return (
    <section
      className="relative py-10 sm:py-14 overflow-hidden"
      style={{ backgroundColor: '#4A7C4E' }}
    >
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 25% 50%, rgba(255,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 75% 50%, rgba(255,255,255,0.08) 0%, transparent 50%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`text-center py-4 ${
                index < stats.length - 1
                  ? 'md:border-r md:border-white/20'
                  : ''
              }`}
            >
              <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-1">
                <AnimatedCounter end={stat.number} suffix={stat.suffix} />
              </div>
              <p className="text-sm sm:text-base text-white/80 font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
