import { ArrowRight, ChevronDown } from 'lucide-react'

function FarmerSVG() {
  return (
    <svg viewBox="0 0 400 350" className="w-full max-w-md mx-auto animate-float" fill="none">
      {/* Sun */}
      <circle cx="320" cy="60" r="35" fill="#E8D5A3" opacity="0.8" />
      <circle cx="320" cy="60" r="25" fill="#C49A6C" opacity="0.6" />
      
      {/* Ground */}
      <ellipse cx="200" cy="320" rx="180" ry="20" fill="#8FBA74" opacity="0.3" />
      
      {/* Wheat stalks left */}
      <g opacity="0.7">
        <line x1="60" y1="300" x2="70" y2="180" stroke="#C49A6C" strokeWidth="2.5" />
        <ellipse cx="70" cy="180" rx="6" ry="15" fill="#E8D5A3" transform="rotate(-10 70 180)" />
        <ellipse cx="65" cy="195" rx="5" ry="12" fill="#E8D5A3" transform="rotate(15 65 195)" />
        <ellipse cx="75" cy="190" rx="5" ry="12" fill="#E8D5A3" transform="rotate(-15 75 190)" />
        
        <line x1="90" y1="300" x2="95" y2="200" stroke="#C49A6C" strokeWidth="2.5" />
        <ellipse cx="95" cy="200" rx="6" ry="15" fill="#E8D5A3" transform="rotate(-5 95 200)" />
        <ellipse cx="90" cy="215" rx="5" ry="12" fill="#E8D5A3" transform="rotate(10 90 215)" />
        
        <line x1="45" y1="300" x2="50" y2="210" stroke="#C49A6C" strokeWidth="2" />
        <ellipse cx="50" cy="210" rx="5" ry="13" fill="#E8D5A3" transform="rotate(-8 50 210)" />
      </g>
      
      {/* Wheat stalks right */}
      <g opacity="0.7">
        <line x1="330" y1="300" x2="325" y2="195" stroke="#C49A6C" strokeWidth="2.5" />
        <ellipse cx="325" cy="195" rx="6" ry="15" fill="#E8D5A3" transform="rotate(10 325 195)" />
        <ellipse cx="330" cy="210" rx="5" ry="12" fill="#E8D5A3" transform="rotate(-15 330 210)" />
        
        <line x1="355" y1="300" x2="350" y2="210" stroke="#C49A6C" strokeWidth="2.5" />
        <ellipse cx="350" cy="210" rx="6" ry="15" fill="#E8D5A3" transform="rotate(5 350 210)" />
        
        <line x1="310" y1="300" x2="305" y2="215" stroke="#C49A6C" strokeWidth="2" />
        <ellipse cx="305" cy="215" rx="5" ry="13" fill="#E8D5A3" transform="rotate(8 305 215)" />
      </g>
      
      {/* Farmer body */}
      <g>
        {/* Legs */}
        <rect x="175" y="270" width="16" height="45" rx="6" fill="#6B4226" />
        <rect x="205" y="270" width="16" height="45" rx="6" fill="#6B4226" />
        
        {/* Feet */}
        <ellipse cx="183" cy="315" rx="12" ry="6" fill="#3D2B1F" />
        <ellipse cx="213" cy="315" rx="12" ry="6" fill="#3D2B1F" />
        
        {/* Torso (kurta) */}
        <rect x="168" y="200" width="60" height="75" rx="10" fill="#FEFCF8" />
        <rect x="168" y="200" width="60" height="75" rx="10" stroke="#E8D5A3" strokeWidth="1.5" fill="none" />
        
        {/* Arms */}
        <rect x="145" y="210" width="25" height="14" rx="7" fill="#C49A6C" />
        <rect x="226" y="205" width="28" height="14" rx="7" fill="#C49A6C" transform="rotate(15 240 212)" />
        
        {/* Head */}
        <circle cx="198" cy="185" r="28" fill="#C49A6C" />
        
        {/* Turban */}
        <path d="M170 180 Q175 155 198 150 Q221 155 226 180 Q220 165 198 162 Q176 165 170 180Z" fill="#4A7C4E" />
        <path d="M172 182 Q178 170 198 167 Q218 170 224 182" fill="#6BA368" />
        
        {/* Eyes */}
        <circle cx="189" cy="183" r="3" fill="#3D2B1F" />
        <circle cx="207" cy="183" r="3" fill="#3D2B1F" />
        
        {/* Smile */}
        <path d="M190 194 Q198 200 206 194" stroke="#3D2B1F" strokeWidth="2" fill="none" strokeLinecap="round" />
        
        {/* Mustache */}
        <path d="M188 190 Q193 187 198 190 Q203 187 208 190" stroke="#3D2B1F" strokeWidth="1.5" fill="none" />
      </g>
      
      {/* Phone in hand */}
      <g>
        <rect x="230" y="195" width="22" height="38" rx="4" fill="#3D2B1F" />
        <rect x="232" y="199" width="18" height="30" rx="2" fill="#4A7C4E" />
        {/* Screen glow */}
        <rect x="234" y="201" width="14" height="20" rx="1" fill="#8FBA74" opacity="0.6" />
        {/* Signal waves */}
        <path d="M260 195 Q268 188 260 181" stroke="#8FBA74" strokeWidth="1.5" fill="none" opacity="0.6" />
        <path d="M264 198 Q275 188 264 178" stroke="#8FBA74" strokeWidth="1.5" fill="none" opacity="0.4" />
        <path d="M268 201 Q282 188 268 175" stroke="#8FBA74" strokeWidth="1.5" fill="none" opacity="0.2" />
      </g>
      
      {/* Leaf decorations */}
      <g opacity="0.5">
        <path d="M120 120 Q130 100 140 120 Q130 115 120 120Z" fill="#8FBA74" />
        <path d="M280 100 Q290 80 300 100 Q290 95 280 100Z" fill="#6BA368" />
        <path d="M150 80 Q155 65 165 80 Q155 77 150 80Z" fill="#8FBA74" />
      </g>
    </svg>
  )
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-20 pb-12 px-4 wheat-pattern overflow-hidden"
      style={{ backgroundColor: '#F5EDD8' }}
    >
      {/* Decorative circles */}
      <div
        className="absolute top-20 left-10 w-72 h-72 rounded-full opacity-20 blur-3xl"
        style={{ backgroundColor: '#8FBA74' }}
      />
      <div
        className="absolute bottom-20 right-10 w-96 h-96 rounded-full opacity-15 blur-3xl"
        style={{ backgroundColor: '#E8D5A3' }}
      />

      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6 animate-fade-in-up"
              style={{ backgroundColor: 'rgba(143, 186, 116, 0.2)', color: '#3D2B1F', border: '1px solid rgba(143, 186, 116, 0.4)' }}
            >
              <span>🌱</span>
              <span>India ka Pehla AI Khet Sahayak</span>
            </div>

            {/* Heading */}
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6"
              style={{ color: '#3D2B1F' }}
            >
              Fasal ki Takleef?
              <br />
              <span style={{ color: '#4A7C4E' }}>Ab AI Batayega Ilaaj!</span>
            </h1>

            {/* Subheading */}
            <p
              className="text-base sm:text-lg max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed"
              style={{ color: '#6B4226' }}
            >
              Photo khicho, disease pata karo. Mandi bhav dekho. Mausam ki salah lo. Sab kuch ek jagah — bilkul free.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start mb-6">
              <a
                href="#demo"
                className="group flex items-center gap-2 px-8 py-3.5 text-base font-semibold text-white rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-xl active:scale-95"
                style={{ backgroundColor: '#4A7C4E' }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#6BA368')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#4A7C4E')}
              >
                Abhi Try Karein
                <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#howItWorks"
                className="px-8 py-3.5 text-base font-semibold rounded-xl border-2 transition-all duration-300 hover:scale-105 active:scale-95"
                style={{ color: '#3D2B1F', borderColor: '#3D2B1F' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#3D2B1F'
                  e.currentTarget.style.color = '#FEFCF8'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent'
                  e.currentTarget.style.color = '#3D2B1F'
                }}
              >
                Kaise Kaam Karta Hai?
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 justify-center lg:justify-start text-sm"
              style={{ color: '#6B4226' }}
            >
              <span className="flex items-center gap-1.5">
                <span style={{ color: '#4A7C4E' }}>✓</span> Bilkul Free
              </span>
              <span className="flex items-center gap-1.5">
                <span style={{ color: '#4A7C4E' }}>✓</span> Hindi mein
              </span>
              <span className="flex items-center gap-1.5">
                <span style={{ color: '#4A7C4E' }}>✓</span> Internet ke bina bhi
              </span>
            </div>
          </div>

          {/* Farmer Illustration */}
          <div className="flex-1 w-full max-w-md lg:max-w-lg">
            <FarmerSVG />
          </div>
        </div>
      </div>

      {/* Scroll down indicator */}
      <div className="absolute bottom-8 left-1/2 animate-bounce-down">
        <ChevronDown size={28} style={{ color: '#6B4226' }} className="opacity-60" />
      </div>
    </section>
  )
}
