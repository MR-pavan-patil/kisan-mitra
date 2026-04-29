import { useEffect, useRef, useState } from 'react'

const steps = [
  { number: 1, icon: '📸', title: 'Photo Khicho', desc: 'Apni fasal, mandi slip ya koi bhi sawal' },
  { number: 2, icon: '🤖', title: 'AI Samjha', desc: 'Claude AI turant analyze karta hai' },
  { number: 3, icon: '✅', title: 'Jawab Milega', desc: 'Hindi mein clear advice — bilkul free' },
]

function StepCard({ step, index, visible }) {
  return (
    <div
      className="flex flex-col items-center text-center"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(30px)',
        transition: `all 0.6s ease-out ${index * 0.2}s`,
      }}
    >
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-extrabold text-white mb-4"
        style={{ backgroundColor: '#4A7C4E', boxShadow: '0 4px 14px rgba(74, 124, 78, 0.3)' }}
      >
        {step.number}
      </div>
      <div className="text-4xl mb-3">{step.icon}</div>
      <h3 className="text-lg sm:text-xl font-bold mb-2" style={{ color: '#3D2B1F' }}>{step.title}</h3>
      <p className="text-sm sm:text-base max-w-xs" style={{ color: '#6B4226' }}>{step.desc}</p>
    </div>
  )
}

function DashedArrow() {
  return (
    <div className="hidden md:flex items-center justify-center px-2 mt-[-30px]">
      <svg width="80" height="24" viewBox="0 0 80 24" fill="none">
        <path d="M0 12 H60" stroke="#C49A6C" strokeWidth="2" strokeDasharray="6 4" />
        <path d="M55 6 L65 12 L55 18" stroke="#C49A6C" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  )
}

export default function HowItWorks() {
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
    <section id="howItWorks" ref={ref} className="py-16 sm:py-24 px-4" style={{ backgroundColor: '#F5EDD8' }}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4" style={{ color: '#3D2B1F' }}>
            Kaise Kaam Karta Hai?
          </h2>
          <p className="text-base sm:text-lg font-medium" style={{ color: '#6B4226' }}>Sirf 3 simple steps</p>
        </div>

        <div className="flex flex-col md:flex-row items-center md:items-start justify-center gap-8 md:gap-0">
          {steps.map((step, index) => (
            <div key={step.number} className="flex flex-col md:flex-row items-center">
              <div className="p-6 sm:p-8 rounded-2xl" style={{ backgroundColor: '#FEFCF8', border: '1px solid #E8D5A3' }}>
                <StepCard step={step} index={index} visible={visible} />
              </div>
              {index < steps.length - 1 && <DashedArrow />}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
