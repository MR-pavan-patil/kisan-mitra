import { useState, useRef, useCallback } from 'react'
import { Upload, Camera, X, Share2, ExternalLink, Check, Phone } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorCard from '../components/ErrorCard'
import Footer from '../components/Footer'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const crops = [
  { value: 'wheat', label: 'Wheat', hindi: 'गेहूं' },
  { value: 'rice', label: 'Rice', hindi: 'चावल' },
  { value: 'tomato', label: 'Tomato', hindi: 'टमाटर' },
  { value: 'potato', label: 'Potato', hindi: 'आलू' },
  { value: 'corn', label: 'Corn', hindi: 'मक्का' },
  { value: 'onion', label: 'Onion', hindi: 'प्याज' },
  { value: 'cotton', label: 'Cotton', hindi: 'कपास' },
  { value: 'soybean', label: 'Soybean', hindi: 'सोयाबीन' },
]

const commonDiseases = [
  {
    crop: 'Wheat (गेहूं)',
    diseases: [
      { name: 'Rust (गेरुआ)', severity: 'high' },
      { name: 'Blast', severity: 'high' },
      { name: 'Smut (कंडुआ)', severity: 'medium' },
    ],
  },
  {
    crop: 'Tomato (टमाटर)',
    diseases: [
      { name: 'Blight (झुलसा)', severity: 'high' },
      { name: 'Mosaic Virus', severity: 'medium' },
      { name: 'Wilt (उकठा)', severity: 'high' },
    ],
  },
  {
    crop: 'Rice (चावल)',
    diseases: [
      { name: 'Blast (ब्लास्ट)', severity: 'high' },
      { name: 'Brown Spot', severity: 'medium' },
      { name: 'Sheath Blight', severity: 'medium' },
    ],
  },
]

function UploadArea({ onFileSelect, isDragging, onDragOver, onDragLeave, onDrop }) {
  const fileRef = useRef(null)

  return (
    <div
      className="rounded-2xl p-8 sm:p-12 text-center cursor-pointer transition-all duration-300"
      style={{
        border: isDragging ? '2px dashed #4A7C4E' : '2px dashed #C49A6C',
        backgroundColor: isDragging ? 'rgba(74, 124, 78, 0.05)' : 'transparent',
        minHeight: '200px',
      }}
      onClick={() => fileRef.current?.click()}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      <Camera size={48} className="mx-auto mb-4 opacity-50" style={{ color: '#C49A6C' }} />
      <p className="text-base font-semibold mb-1" style={{ color: '#3D2B1F' }}>
        Click to upload your crop photo
      </p>
      <p className="text-sm mb-3" style={{ color: '#6B4226' }}>
        or drag and drop
      </p>
      <p className="text-xs" style={{ color: '#C49A6C' }}>
        Supports: JPG, PNG, WEBP (max 10MB)
      </p>
      <input
        ref={fileRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files[0]
          if (file) onFileSelect(file)
        }}
      />
    </div>
  )
}

function CropSelector({ selected, onSelect }) {
  return (
    <div className="mt-5">
      <p className="text-sm font-semibold mb-3" style={{ color: '#3D2B1F' }}>
        Select your crop:
      </p>
      <div className="flex flex-wrap gap-2">
        {crops.map((crop) => (
          <button
            key={crop.value}
            onClick={() => onSelect(crop.value)}
            className="px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 hover:scale-105"
            style={{
              backgroundColor: selected === crop.value ? '#4A7C4E' : '#FEFCF8',
              color: selected === crop.value ? '#FFFFFF' : '#3D2B1F',
              border: selected === crop.value ? '1px solid #4A7C4E' : '1px solid #E8D5A3',
            }}
          >
            {crop.label} ({crop.hindi})
          </button>
        ))}
      </div>
    </div>
  )
}

function ResultCard({ result, onReset }) {
  const [copied, setCopied] = useState(false)

  const severityConfig = {
    low: { bg: 'rgba(74, 124, 78, 0.15)', color: '#4A7C4E', label: 'Low Risk' },
    medium: { bg: 'rgba(239, 159, 39, 0.15)', color: '#EF9F27', label: 'Medium Risk' },
    high: { bg: 'rgba(226, 75, 74, 0.15)', color: '#E24B4A', label: 'High Risk ⚠️' },
  }

  const severity = severityConfig[result.severity] || severityConfig.medium

  const handleShare = async () => {
    const text = `KisanMitra AI Diagnosis:\nDisease: ${result.disease || 'Unknown'}\nSeverity: ${severity.label}\nTreatment: ${result.treatment || 'N/A'}`
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard not available */
    }
  }

  return (
    <div className="rounded-2xl p-6 sm:p-8" style={{ backgroundColor: '#FEFCF8', border: '1px solid #E8D5A3' }}>
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3 mb-5">
        <h3 className="text-lg font-bold" style={{ color: '#3D2B1F' }}>
          ✅ Diagnosis Complete
        </h3>
        <span
          className="px-3 py-1.5 rounded-full text-xs font-bold"
          style={{ backgroundColor: severity.bg, color: severity.color }}
        >
          {severity.label}
        </span>
      </div>

      {/* Disease Name */}
      <h2 className="text-2xl sm:text-3xl font-extrabold mb-6" style={{ color: '#3D2B1F' }}>
        {result.disease || 'Disease Detected'}
      </h2>

      {/* Sections */}
      <div className="space-y-5">
        {result.description && (
          <div className="p-4 rounded-xl" style={{ backgroundColor: 'rgba(232, 213, 163, 0.2)' }}>
            <h4 className="text-sm font-bold mb-2" style={{ color: '#3D2B1F' }}>🔍 What is this?</h4>
            <p className="text-sm leading-relaxed" style={{ color: '#6B4226' }}>{result.description}</p>
          </div>
        )}

        {result.treatment && (
          <div>
            <h4 className="text-sm font-bold mb-3" style={{ color: '#3D2B1F' }}>💊 Treatment Steps</h4>
            <div className="space-y-2">
              {(Array.isArray(result.treatment) ? result.treatment : [result.treatment]).map((step, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-3 rounded-xl"
                  style={{ backgroundColor: 'rgba(143, 186, 116, 0.08)', border: '1px solid rgba(143, 186, 116, 0.15)' }}
                >
                  <span
                    className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0 mt-0.5"
                    style={{ backgroundColor: '#4A7C4E' }}
                  >
                    {i + 1}
                  </span>
                  <p className="text-sm" style={{ color: '#3D2B1F' }}>{step}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {result.medicine && (
          <div className="p-4 rounded-xl" style={{ backgroundColor: 'rgba(196, 154, 108, 0.15)', border: '1px solid rgba(196, 154, 108, 0.3)' }}>
            <h4 className="text-sm font-bold mb-2" style={{ color: '#3D2B1F' }}>🧪 Recommended Medicine</h4>
            <p className="text-sm font-medium" style={{ color: '#6B4226' }}>{result.medicine}</p>
          </div>
        )}

        {result.prevention && (
          <div>
            <h4 className="text-sm font-bold mb-2" style={{ color: '#3D2B1F' }}>🛡️ Prevention Tips</h4>
            <ul className="space-y-1.5">
              {(Array.isArray(result.prevention) ? result.prevention : [result.prevention]).map((tip, i) => (
                <li key={i} className="flex items-start gap-2 text-sm" style={{ color: '#6B4226' }}>
                  <span style={{ color: '#4A7C4E' }}>•</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3 mt-6 pt-5" style={{ borderTop: '1px solid #E8D5A3' }}>
        <button
          onClick={onReset}
          className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl transition-all duration-200 hover:scale-105"
          style={{ color: '#3D2B1F', border: '1px solid #3D2B1F' }}
        >
          <Camera size={16} /> Detect Another Photo
        </button>
        <button
          onClick={handleShare}
          className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl transition-all duration-200 hover:scale-105"
          style={{ color: '#6B4226', border: '1px solid #E8D5A3' }}
        >
          {copied ? <Check size={16} /> : <Share2 size={16} />}
          {copied ? 'Copied!' : 'Share Result'}
        </button>
      </div>

      {/* Disclaimer */}
      <p className="text-xs mt-5 leading-relaxed" style={{ color: '#C49A6C' }}>
        ⚠️ This is AI-generated advice. Please consult your local Krishi Vigyan Kendra for confirmation.
      </p>
    </div>
  )
}

function InfoPanel() {
  const [openDiseases, setOpenDiseases] = useState(null)

  return (
    <div className="space-y-5">
      {/* How to get best results */}
      <div className="rounded-2xl p-5 sm:p-6" style={{ backgroundColor: '#FEFCF8', border: '1px solid #E8D5A3' }}>
        <h3 className="text-base font-bold mb-4" style={{ color: '#3D2B1F' }}>
          📷 Best Results ke liye Tips
        </h3>
        <ul className="space-y-3">
          {[
            'Acchi dhoop mein photo lo',
            'Affected patti/tane pe focus karo',
            'Blurry photo se bachein',
            'Healthy aur affected dono parts dikhao',
          ].map((tip, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm" style={{ color: '#6B4226' }}>
              <Check size={16} className="shrink-0 mt-0.5" style={{ color: '#4A7C4E' }} />
              {tip}
            </li>
          ))}
        </ul>
      </div>

      {/* Common Diseases */}
      <div className="rounded-2xl p-5 sm:p-6" style={{ backgroundColor: '#FEFCF8', border: '1px solid #E8D5A3' }}>
        <h3 className="text-base font-bold mb-4" style={{ color: '#3D2B1F' }}>
          🦠 Common Diseases
        </h3>
        <div className="space-y-2">
          {commonDiseases.map((item, i) => (
            <div key={i}>
              <button
                onClick={() => setOpenDiseases(openDiseases === i ? null : i)}
                className="w-full flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-medium transition-colors duration-200"
                style={{
                  color: '#3D2B1F',
                  backgroundColor: openDiseases === i ? 'rgba(232, 213, 163, 0.3)' : 'transparent',
                }}
              >
                {item.crop}
                <span className="text-xs" style={{ color: '#C49A6C' }}>
                  {openDiseases === i ? '▲' : '▼'}
                </span>
              </button>
              {openDiseases === i && (
                <div className="pl-4 pb-2 space-y-1.5 mt-1">
                  {item.diseases.map((d, j) => (
                    <div key={j} className="flex items-center gap-2 text-sm" style={{ color: '#6B4226' }}>
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{
                          backgroundColor:
                            d.severity === 'high' ? '#E24B4A' : d.severity === 'medium' ? '#EF9F27' : '#4A7C4E',
                        }}
                      />
                      {d.name}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Need more help */}
      <div className="rounded-2xl p-5 sm:p-6" style={{ backgroundColor: '#FEFCF8', border: '1px solid #E8D5A3' }}>
        <h3 className="text-base font-bold mb-4" style={{ color: '#3D2B1F' }}>
          🆘 Aur Madad Chahiye?
        </h3>
        <div className="space-y-3">
          <a
            href="tel:18001801551"
            className="flex items-center gap-2.5 text-sm font-medium transition-opacity duration-200 hover:opacity-80"
            style={{ color: '#4A7C4E' }}
          >
            <Phone size={16} />
            Kisan Helpline: 1800-180-1551 (Free)
          </a>
          <a
            href="https://kvk.icar.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-semibold rounded-xl transition-all duration-200 hover:scale-105"
            style={{ color: '#3D2B1F', border: '1px solid #E8D5A3' }}
          >
            <ExternalLink size={16} />
            Nearest KVK Dhundhein
          </a>
        </div>
      </div>
    </div>
  )
}

export default function DiseasePage() {
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState(null)
  const [selectedCrop, setSelectedCrop] = useState('tomato')
  const [isDragging, setIsDragging] = useState(false)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  const handleFileSelect = useCallback((file) => {
    if (file.size > 10 * 1024 * 1024) {
      setError('File size 10MB se kam honi chahiye.')
      return
    }
    setImage(file)
    setPreview(URL.createObjectURL(file))
    setResult(null)
    setError(null)
  }, [])

  const handleDragOver = useCallback((e) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback(() => {
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith('image/')) {
      handleFileSelect(file)
    }
  }, [handleFileSelect])

  const handleDetect = async () => {
    if (!image) return
    setLoading(true)
    setError(null)
    setResult(null)

    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 30000)

    try {
      const formData = new FormData()
      formData.append('file', image)
      formData.append('crop', selectedCrop)

      const response = await fetch(`${API_URL}/disease/detect`, {
        method: 'POST',
        body: formData,
        signal: controller.signal,
      })
      if (!response.ok) throw new Error('Server error')
      const data = await response.json()
      setResult(data)
    } catch (err) {
      if (err.name === 'AbortError') {
        setError('Request timeout — server bahut slow hai. Dobara try karein.')
      } else {
        setError('😔 Server se connection nahi ho paya. Check karein ki backend chal raha hai.')
      }
    } finally {
      clearTimeout(timeout)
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
    <div style={{ backgroundColor: '#F5EDD8' }} className="min-h-screen">
      <PageHeader
        title="Fasal Rog Detector"
        subtitle="Upload a photo of your crop — AI will detect the disease and suggest treatment in Hindi"
        badge="Powered by Claude Vision AI"
        breadcrumbs={[{ label: 'Fasal Rog Detector' }]}
      />

      <div className="max-w-6xl mx-auto px-4 pb-16">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column — Upload + Result */}
          <div className="flex-1 lg:w-[60%] space-y-6">
            {!result && (
              <>
                {!preview ? (
                  <UploadArea
                    onFileSelect={handleFileSelect}
                    isDragging={isDragging}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                  />
                ) : (
                  <div className="space-y-4">
                    <div className="relative rounded-xl overflow-hidden" style={{ border: '1px solid #E8D5A3' }}>
                      <img
                        src={preview}
                        alt="Crop preview"
                        className="w-full h-64 sm:h-80 object-cover"
                      />
                      <button
                        onClick={handleReset}
                        className="absolute top-3 right-3 p-2 rounded-full text-white transition-all duration-200 hover:scale-110"
                        style={{ backgroundColor: 'rgba(61, 43, 31, 0.7)' }}
                      >
                        <X size={16} />
                      </button>
                    </div>
                    <button
                      onClick={handleReset}
                      className="text-xs font-medium transition-opacity hover:opacity-70"
                      style={{ color: '#6B4226' }}
                    >
                      ✕ Remove photo
                    </button>
                  </div>
                )}

                <CropSelector selected={selectedCrop} onSelect={setSelectedCrop} />

                {preview && !loading && (
                  <button
                    onClick={handleDetect}
                    className="w-full py-4 text-white font-bold text-base rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-95"
                    style={{ backgroundColor: '#4A7C4E', height: '56px' }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#6BA368')}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#4A7C4E')}
                  >
                    🔍 Detect Disease
                  </button>
                )}
              </>
            )}

            {loading && <LoadingSpinner message="AI photo analyze kar raha hai... (30 sec tak lag sakta hai)" />}
            {error && <ErrorCard message={error} onRetry={handleDetect} />}
            {result && <ResultCard result={result} onReset={handleReset} />}
          </div>

          {/* Right Column — Info Panel */}
          <div className="lg:w-[40%]">
            <InfoPanel />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
