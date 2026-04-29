import { useEffect, useRef, useState } from 'react'
import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Ramesh Patel',
    location: 'Gujarat',
    initials: 'RP',
    color: '#4A7C4E',
    quote: 'Tomato mein blast disease pehli baar sahi pakda. Bahut kaam aaya!',
    stars: 5,
  },
  {
    name: 'Sunita Devi',
    location: 'UP',
    initials: 'SD',
    color: '#C49A6C',
    quote: 'Mandi bhav har din dekh ke sahi time pe becha. 20% zyada mila!',
    stars: 5,
  },
  {
    name: 'Mohan Singh',
    location: 'Punjab',
    initials: 'MS',
    color: '#4A7C9E',
    quote: 'Sarkar ki scheme ke baare mein pehli baar pata chala. KCC bana liya!',
    stars: 5,
  },
]

function TestimonialCard({ testimonial, index, visible }) {
  return (
    <div
      className="min-w-[280px] sm:min-w-0 p-6 sm:p-8 rounded-xl flex flex-col"
      style={{
        backgroundColor: '#FEFCF8',
        border: '1px solid #E8D5A3',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(30px)',
        transition: `all 0.6s ease-out ${index * 0.15}s`,
      }}
    >
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: testimonial.stars }).map((_, i) => (
          <Star key={i} size={16} fill="#F59E0B" stroke="#F59E0B" />
        ))}
      </div>

      {/* Quote */}
      <p className="text-sm sm:text-base leading-relaxed flex-1 mb-6" style={{ color: '#6B4226' }}>
        &ldquo;{testimonial.quote}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white"
          style={{ backgroundColor: testimonial.color }}
        >
          {testimonial.initials}
        </div>
        <div>
          <p className="text-sm font-bold" style={{ color: '#3D2B1F' }}>{testimonial.name}</p>
          <p className="text-xs" style={{ color: '#6B4226' }}>{testimonial.location}</p>
        </div>
      </div>
    </div>
  )
}

export default function Testimonials() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setVisible(true); observer.disconnect() }
      },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="testimonials" ref={ref} className="py-16 sm:py-24 px-4" style={{ backgroundColor: '#F5EDD8' }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4" style={{ color: '#3D2B1F' }}>
            Kisano ne Kya Kaha?
          </h2>
          <p className="text-base sm:text-lg font-medium" style={{ color: '#6B4226' }}>
            Real feedback from real farmers
          </p>
        </div>

        {/* Cards: horizontal scroll on mobile, grid on desktop */}
        <div className="flex md:grid md:grid-cols-3 gap-6 overflow-x-auto pb-4 md:pb-0 snap-x snap-mandatory md:snap-none -mx-4 px-4 md:mx-0 md:px-0">
          {testimonials.map((t, i) => (
            <div key={t.name} className="snap-center shrink-0 w-[85%] sm:w-auto">
              <TestimonialCard testimonial={t} index={i} visible={visible} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
