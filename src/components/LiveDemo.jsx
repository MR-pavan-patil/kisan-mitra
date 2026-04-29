import { useState, useRef } from 'react'
import { Upload, Loader2, AlertCircle, Search, CloudSun, FileText } from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const tabs = [
  { id: 'fasal', label: 'Fasal Rog', icon: '🔬' },
  { id: 'mandi', label: 'Mandi Bhav', icon: '📊' },
  { id: 'mausam', label: 'Mausam', icon: '☁️' },
  { id: 'yojana', label: 'Yojana', icon: '📋' },
]

function ErrorMessage({ message }) {
  return (
    <div className="flex items-center gap-3 p-4 rounded-xl" style={{ backgroundColor: 'rgba(220, 38, 38, 0.08)', border: '1px solid rgba(220, 38, 38, 0.2)' }}>
      <AlertCircle size={20} style={{ color: '#DC2626' }} />
      <p className="text-sm" style={{ color: '#DC2626' }}>{message}</p>
    </div>
  )
}

function LoadingSpinner({ text }) {
  return (
    <div className="flex flex-col items-center gap-3 py-8">
      <Loader2 size={32} className="animate-spin" style={{ color: '#4A7C4E' }} />
      <p className="text-sm font-medium animate-pulse-soft" style={{ color: '#6B4226' }}>{text}</p>
    </div>
  )
}

function FasalRogTab() {
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const fileRef = useRef(null)

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setImage(file)
      setPreview(URL.createObjectURL(file))
      setResult(null)
      setError(null)
    }
  }

  const handleDetect = async () => {
    if (!image) return
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const formData = new FormData()
      formData.append('file', image)
      const response = await fetch(`${API_URL}/disease/detect`, {
        method: 'POST',
        body: formData,
      })
      if (!response.ok) throw new Error('Server error')
      const data = await response.json()
      setResult(data)
    } catch (err) {
      setError('😔 Kuch gadbad — dobara try karo. Server se connection nahi ho paya.')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setImage(null)
    setPreview(null)
    setResult(null)
    setError(null)
  }

  return (
    <div className="space-y-5">
      {!preview ? (
        <div
          className="upload-area rounded-xl p-8 sm:p-12 text-center cursor-pointer"
          onClick={() => fileRef.current?.click()}
        >
          <Upload size={40} className="mx-auto mb-4 opacity-50" style={{ color: '#6B4226' }} />
          <p className="text-base font-medium mb-2" style={{ color: '#3D2B1F' }}>
            📸 Apni fasal ki photo yahan daalo
          </p>
          <p className="text-sm" style={{ color: '#6B4226' }}>
            Click karein ya drag & drop karein
          </p>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />
        </div>
      ) : (
        <div className="space-y-4">
          <div className="relative rounded-xl overflow-hidden" style={{ border: '1px solid #E8D5A3' }}>
            <img src={preview} alt="Fasal preview" className="w-full h-48 sm:h-64 object-cover" />
            <button
              onClick={handleReset}
              className="absolute top-3 right-3 px-3 py-1.5 text-xs font-medium rounded-lg text-white"
              style={{ backgroundColor: 'rgba(61, 43, 31, 0.7)' }}
            >
              Badlo
            </button>
          </div>

          {!loading && !result && (
            <button
              onClick={handleDetect}
              className="w-full py-3 text-white font-semibold rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-95"
              style={{ backgroundColor: '#4A7C4E' }}
            >
              🔍 Janch Karo
            </button>
          )}
        </div>
      )}

      {loading && <LoadingSpinner text="AI dekh raha hai..." />}
      {error && <ErrorMessage message={error} />}

      {result && (
        <div className="space-y-3 p-4 rounded-xl" style={{ backgroundColor: 'rgba(143, 186, 116, 0.1)', border: '1px solid rgba(143, 186, 116, 0.3)' }}>
          <div className="flex items-center justify-between">
            <h4 className="font-bold" style={{ color: '#3D2B1F' }}>{result.disease || 'Disease Name'}</h4>
            <span className="px-2.5 py-1 text-xs font-semibold rounded-full text-white" style={{ backgroundColor: result.severity === 'high' ? '#DC2626' : result.severity === 'medium' ? '#F59E0B' : '#4A7C4E' }}>
              {result.severity || 'Medium'}
            </span>
          </div>
          {result.treatment && (
            <div>
              <p className="text-sm font-semibold mb-1" style={{ color: '#3D2B1F' }}>Ilaaj:</p>
              <p className="text-sm" style={{ color: '#6B4226' }}>{result.treatment}</p>
            </div>
          )}
          {result.medicine && (
            <div>
              <p className="text-sm font-semibold mb-1" style={{ color: '#3D2B1F' }}>Dawai:</p>
              <p className="text-sm" style={{ color: '#6B4226' }}>{result.medicine}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function MandiBhavTab() {
  const [commodity, setCommodity] = useState('')
  const [state, setState] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  const commodities = [
    { value: 'tomato', label: 'Tamatar (Tomato)' },
    { value: 'potato', label: 'Aalu (Potato)' },
    { value: 'onion', label: 'Pyaaz (Onion)' },
    { value: 'wheat', label: 'Gehu (Wheat)' },
    { value: 'rice', label: 'Chaawal (Rice)' },
  ]

  const states = [
    { value: 'maharashtra', label: 'Maharashtra' },
    { value: 'up', label: 'Uttar Pradesh' },
    { value: 'punjab', label: 'Punjab' },
    { value: 'mp', label: 'Madhya Pradesh' },
    { value: 'karnataka', label: 'Karnataka' },
  ]

  const handleSearch = async () => {
    if (!commodity || !state) return
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const response = await fetch(`${API_URL}/mandi/prices?commodity=${commodity}&state=${state}`)
      if (!response.ok) throw new Error('Server error')
      const data = await response.json()
      setResult(data)
    } catch (err) {
      setError('😔 Mandi bhav load nahi ho paya — dobara try karo.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <select
          value={commodity}
          onChange={(e) => setCommodity(e.target.value)}
          className="w-full px-4 py-3 rounded-xl text-sm font-medium appearance-none cursor-pointer"
          style={{ backgroundColor: '#F5EDD8', color: '#3D2B1F', border: '1px solid #E8D5A3' }}
        >
          <option value="">Fasal chunein...</option>
          {commodities.map((c) => (
            <option key={c.value} value={c.value}>{c.label}</option>
          ))}
        </select>

        <select
          value={state}
          onChange={(e) => setState(e.target.value)}
          className="w-full px-4 py-3 rounded-xl text-sm font-medium appearance-none cursor-pointer"
          style={{ backgroundColor: '#F5EDD8', color: '#3D2B1F', border: '1px solid #E8D5A3' }}
        >
          <option value="">State chunein...</option>
          {states.map((s) => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>
      </div>

      <button
        onClick={handleSearch}
        disabled={!commodity || !state || loading}
        className="w-full py-3 text-white font-semibold rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
        style={{ backgroundColor: '#4A7C4E' }}
      >
        📊 Bhav Dekho
      </button>

      {loading && <LoadingSpinner text="Mandi bhav dekh rahe hai..." />}
      {error && <ErrorMessage message={error} />}

      {result && result.prices && (
        <div className="space-y-3">
          {result.prices.map((price, i) => (
            <div key={i} className="p-4 rounded-xl" style={{ backgroundColor: 'rgba(196, 154, 108, 0.1)', border: '1px solid rgba(196, 154, 108, 0.3)' }}>
              <p className="font-bold text-sm mb-2" style={{ color: '#3D2B1F' }}>{price.market}</p>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div>
                  <p className="text-xs" style={{ color: '#6B4226' }}>Min</p>
                  <p className="font-bold text-sm" style={{ color: '#3D2B1F' }}>₹{price.min}</p>
                </div>
                <div>
                  <p className="text-xs" style={{ color: '#6B4226' }}>Max</p>
                  <p className="font-bold text-sm" style={{ color: '#3D2B1F' }}>₹{price.max}</p>
                </div>
                <div>
                  <p className="text-xs" style={{ color: '#6B4226' }}>Modal</p>
                  <p className="font-bold text-sm" style={{ color: '#4A7C4E' }}>₹{price.modal}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function MausamTab() {
  const [city, setCity] = useState('')
  const [crop, setCrop] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  const crops = [
    { value: 'wheat', label: 'Gehu (Wheat)' },
    { value: 'rice', label: 'Chaawal (Rice)' },
    { value: 'cotton', label: 'Kapas (Cotton)' },
    { value: 'sugarcane', label: 'Ganna (Sugarcane)' },
    { value: 'tomato', label: 'Tamatar (Tomato)' },
  ]

  const handleSearch = async () => {
    if (!city || !crop) return
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const response = await fetch(`${API_URL}/weather/advice?city=${encodeURIComponent(city)}&crop=${crop}`)
      if (!response.ok) throw new Error('Server error')
      const data = await response.json()
      setResult(data)
    } catch (err) {
      setError('😔 Mausam data load nahi ho paya — dobara try karo.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Apna shehar likho..."
          className="w-full px-4 py-3 rounded-xl text-sm font-medium placeholder:text-sm"
          style={{ backgroundColor: '#F5EDD8', color: '#3D2B1F', border: '1px solid #E8D5A3' }}
        />

        <select
          value={crop}
          onChange={(e) => setCrop(e.target.value)}
          className="w-full px-4 py-3 rounded-xl text-sm font-medium appearance-none cursor-pointer"
          style={{ backgroundColor: '#F5EDD8', color: '#3D2B1F', border: '1px solid #E8D5A3' }}
        >
          <option value="">Fasal chunein...</option>
          {crops.map((c) => (
            <option key={c.value} value={c.value}>{c.label}</option>
          ))}
        </select>
      </div>

      <button
        onClick={handleSearch}
        disabled={!city || !crop || loading}
        className="w-full py-3 text-white font-semibold rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
        style={{ backgroundColor: '#4A7C4E' }}
      >
        ☁️ Mausam Dekho
      </button>

      {loading && <LoadingSpinner text="Mausam dekh rahe hai..." />}
      {error && <ErrorMessage message={error} />}

      {result && (
        <div className="space-y-4">
          {result.forecast && (
            <div className="grid grid-cols-7 gap-2">
              {result.forecast.map((day, i) => (
                <div key={i} className="text-center p-2 rounded-lg" style={{ backgroundColor: 'rgba(74, 124, 158, 0.08)', border: '1px solid rgba(74, 124, 158, 0.2)' }}>
                  <p className="text-xs font-medium" style={{ color: '#6B4226' }}>{day.day}</p>
                  <p className="text-lg my-1">{day.icon || '🌤️'}</p>
                  <p className="text-xs font-bold" style={{ color: '#3D2B1F' }}>{day.temp}°</p>
                </div>
              ))}
            </div>
          )}
          {result.advice && (
            <div className="p-4 rounded-xl" style={{ backgroundColor: 'rgba(74, 124, 158, 0.08)', border: '1px solid rgba(74, 124, 158, 0.2)' }}>
              <p className="text-sm font-semibold mb-2" style={{ color: '#3D2B1F' }}>🤖 AI Salah:</p>
              <p className="text-sm leading-relaxed" style={{ color: '#6B4226' }}>{result.advice}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function YojanaTab() {
  const [state, setState] = useState('')
  const [landSize, setLandSize] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  const states = [
    { value: 'maharashtra', label: 'Maharashtra' },
    { value: 'up', label: 'Uttar Pradesh' },
    { value: 'punjab', label: 'Punjab' },
    { value: 'mp', label: 'Madhya Pradesh' },
    { value: 'karnataka', label: 'Karnataka' },
    { value: 'rajasthan', label: 'Rajasthan' },
    { value: 'bihar', label: 'Bihar' },
    { value: 'gujarat', label: 'Gujarat' },
  ]

  const handleSearch = async () => {
    if (!state) return
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const response = await fetch(`${API_URL}/schemes/list?state=${state}${landSize ? `&land_size=${landSize}` : ''}`)
      if (!response.ok) throw new Error('Server error')
      const data = await response.json()
      setResult(data)
    } catch (err) {
      setError('😔 Yojana data load nahi ho paya — dobara try karo.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <select
          value={state}
          onChange={(e) => setState(e.target.value)}
          className="w-full px-4 py-3 rounded-xl text-sm font-medium appearance-none cursor-pointer"
          style={{ backgroundColor: '#F5EDD8', color: '#3D2B1F', border: '1px solid #E8D5A3' }}
        >
          <option value="">State chunein...</option>
          {states.map((s) => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>

        <input
          type="number"
          value={landSize}
          onChange={(e) => setLandSize(e.target.value)}
          placeholder="Zameen kitni hai? (acres)"
          className="w-full px-4 py-3 rounded-xl text-sm font-medium placeholder:text-sm"
          style={{ backgroundColor: '#F5EDD8', color: '#3D2B1F', border: '1px solid #E8D5A3' }}
        />
      </div>

      <button
        onClick={handleSearch}
        disabled={!state || loading}
        className="w-full py-3 text-white font-semibold rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
        style={{ backgroundColor: '#4A7C4E' }}
      >
        📋 Schemes Dekho
      </button>

      {loading && <LoadingSpinner text="Schemes dhoond rahe hai..." />}
      {error && <ErrorMessage message={error} />}

      {result && result.schemes && (
        <div className="space-y-3">
          {result.schemes.map((scheme, i) => (
            <div key={i} className="p-4 rounded-xl" style={{ backgroundColor: 'rgba(124, 74, 124, 0.06)', border: '1px solid rgba(124, 74, 124, 0.2)' }}>
              <h4 className="font-bold text-sm mb-1" style={{ color: '#3D2B1F' }}>{scheme.name}</h4>
              <p className="text-xs mb-3 leading-relaxed" style={{ color: '#6B4226' }}>{scheme.description}</p>
              {scheme.applyLink && (
                <a
                  href={scheme.applyLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex px-4 py-2 text-xs font-semibold text-white rounded-lg transition-all duration-200 hover:scale-105"
                  style={{ backgroundColor: '#4A7C4E' }}
                >
                  Apply Karein →
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default function LiveDemo() {
  const [activeTab, setActiveTab] = useState('fasal')

  const renderTab = () => {
    switch (activeTab) {
      case 'fasal': return <FasalRogTab />
      case 'mandi': return <MandiBhavTab />
      case 'mausam': return <MausamTab />
      case 'yojana': return <YojanaTab />
      default: return <FasalRogTab />
    }
  }

  return (
    <section id="demo" className="py-16 sm:py-24 px-4" style={{ backgroundColor: '#F5EDD8' }}>
      <div className="max-w-2xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-14">
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4"
            style={{ color: '#3D2B1F' }}
          >
            Live Try Karo — Abhi!
          </h2>
          <p className="text-base sm:text-lg font-medium" style={{ color: '#6B4226' }}>
            Koi signup nahi, koi charge nahi
          </p>
        </div>

        {/* Demo Box */}
        <div
          className="rounded-2xl overflow-hidden"
          style={{ backgroundColor: '#FEFCF8', border: '1px solid #E8D5A3' }}
        >
          {/* Tabs */}
          <div className="flex overflow-x-auto" style={{ borderBottom: '1px solid #E8D5A3' }}>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="flex-1 min-w-0 flex items-center justify-center gap-1.5 px-3 sm:px-4 py-3.5 text-xs sm:text-sm font-semibold transition-all duration-200 whitespace-nowrap"
                style={{
                  color: activeTab === tab.id ? '#4A7C4E' : '#6B4226',
                  borderBottom: activeTab === tab.id ? '3px solid #4A7C4E' : '3px solid transparent',
                  backgroundColor: activeTab === tab.id ? 'rgba(74, 124, 78, 0.05)' : 'transparent',
                }}
              >
                <span>{tab.icon}</span>
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="p-5 sm:p-8">
            {renderTab()}
          </div>
        </div>
      </div>
    </section>
  )
}
