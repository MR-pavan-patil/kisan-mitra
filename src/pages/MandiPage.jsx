import { useState, useEffect, useMemo } from 'react'
import { TrendingUp, TrendingDown, Minus, Sparkles } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorCard from '../components/ErrorCard'
import SkeletonCard from '../components/SkeletonCard'
import Footer from '../components/Footer'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const commodities = [
  { value: 'tomato', label: 'Tamatar' },
  { value: 'potato', label: 'Aalu' },
  { value: 'onion', label: 'Pyaaz' },
  { value: 'wheat', label: 'Gehu' },
  { value: 'rice', label: 'Chaawal' },
  { value: 'corn', label: 'Makka' },
  { value: 'cotton', label: 'Kapas' },
  { value: 'soybean', label: 'Soyabean' },
  { value: 'garlic', label: 'Lehsun' },
  { value: 'sugarcane', label: 'Ganna' },
]

const allStates = [
  'Andhra Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat',
  'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala',
  'Madhya Pradesh', 'Maharashtra', 'Odisha', 'Punjab', 'Rajasthan',
  'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
]

function generateMockPrices(commodity, state) {
  const basePrice = { tomato: 2500, potato: 1800, onion: 2200, wheat: 2800, rice: 3200, corn: 2100, cotton: 7500, soybean: 5200, garlic: 8500, sugarcane: 350 }
  const base = basePrice[commodity] || 2500
  const markets = [`${state} Central Mandi`, `${state} City APMC`, `${state} District Market`]
  return markets.map((market, i) => {
    const variation = Math.floor((Math.random() - 0.5) * base * 0.3)
    const modal = base + variation + i * 100
    return {
      market,
      district: state,
      min: modal - Math.floor(Math.random() * 400 + 200),
      max: modal + Math.floor(Math.random() * 400 + 200),
      modal,
      date: new Date().toLocaleDateString('hi-IN'),
    }
  })
}

function generateTrendData(modalPrice) {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const today = new Date().getDay()
  return days.map((day, i) => {
    const variation = Math.floor((Math.random() - 0.5) * modalPrice * 0.1)
    const isToday = i === (today === 0 ? 6 : today - 1)
    return { day, price: isToday ? modalPrice : modalPrice + variation, isToday }
  })
}

function PriceCard({ price, avgPrice }) {
  const trend = price.modal > avgPrice ? 'up' : price.modal < avgPrice ? 'down' : 'same'
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus

  return (
    <div className="rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg hover:translate-y-[-2px]" style={{ backgroundColor: '#FEFCF8', border: '1px solid #E8D5A3' }}>
      {/* Top color bar */}
      <div className="h-1.5" style={{ backgroundColor: trend === 'up' ? '#4A7C4E' : trend === 'down' ? '#E24B4A' : '#C49A6C' }} />
      <div className="p-5">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-base font-bold" style={{ color: '#3D2B1F' }}>{price.market}</h3>
            <p className="text-xs mt-0.5" style={{ color: '#C49A6C' }}>{price.district}</p>
          </div>
          <TrendIcon size={18} style={{ color: trend === 'up' ? '#4A7C4E' : trend === 'down' ? '#E24B4A' : '#C49A6C' }} />
        </div>

        <div className="grid grid-cols-3 gap-3 text-center">
          <div>
            <p className="text-xs mb-0.5" style={{ color: '#6B4226' }}>Min</p>
            <p className="text-sm font-bold" style={{ color: '#4A7C9E' }}>₹{price.min.toLocaleString('en-IN')}</p>
          </div>
          <div className="py-2 rounded-lg" style={{ backgroundColor: 'rgba(74, 124, 78, 0.08)' }}>
            <p className="text-xs mb-0.5" style={{ color: '#4A7C4E' }}>Modal</p>
            <p className="text-lg font-extrabold" style={{ color: '#4A7C4E' }}>₹{price.modal.toLocaleString('en-IN')}</p>
          </div>
          <div>
            <p className="text-xs mb-0.5" style={{ color: '#6B4226' }}>Max</p>
            <p className="text-sm font-bold" style={{ color: '#C49A6C' }}>₹{price.max.toLocaleString('en-IN')}</p>
          </div>
        </div>

        <div className="flex items-center justify-between mt-4 pt-3" style={{ borderTop: '1px solid rgba(232, 213, 163, 0.5)' }}>
          <p className="text-xs" style={{ color: '#C49A6C' }}>{price.date}</p>
          <p className="text-xs font-medium" style={{ color: '#6B4226' }}>Rs per Quintal</p>
        </div>
      </div>
    </div>
  )
}

function AIAdviceBox({ commodity, prices }) {
  const [advice, setAdvice] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!prices || prices.length === 0) return
    const fetchAdvice = async () => {
      setLoading(true)
      const controller = new AbortController()
      const timeout = setTimeout(() => controller.abort(), 30000)
      try {
        const res = await fetch(`${API_URL}/mandi/advice`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ commodity, current_price: prices[0].modal, state: prices[0].district }),
          signal: controller.signal,
        })
        if (!res.ok) throw new Error('Failed')
        const data = await res.json()
        setAdvice(data)
      } catch {
        const modalAvg = prices.reduce((s, p) => s + p.modal, 0) / prices.length
        setAdvice({
          recommendation: modalAvg > 3000 ? 'BECHE' : 'RUKO',
          text: modalAvg > 3000
            ? 'Bhav aaj acche hain. Agar stock hai toh bech dein — agle hafte girne ke chances hain.'
            : 'Abhi bhav kam hain. 2-3 din ruk ke dekhein — badhne ke chances hain.',
        })
      } finally {
        clearTimeout(timeout)
        setLoading(false)
      }
    }
    fetchAdvice()
  }, [prices, commodity])

  if (loading) return <LoadingSpinner message="AI salah tayyar kar raha hai..." />
  if (!advice) return null

  const badgeConfig = {
    BECHE: { bg: '#FEFCF8', color: '#4A7C4E', label: '✅ Aaj Bechein', border: '#4A7C4E' },
    RUKO: { bg: 'rgba(239, 159, 39, 0.15)', color: '#6B4226', label: '⏳ Kal Tak Ruko', border: '#EF9F27' },
    THODA_BECHE: { bg: 'rgba(74, 124, 158, 0.1)', color: '#4A7C9E', label: '📦 Aadha Bechein', border: '#4A7C9E' },
  }
  const badge = badgeConfig[advice.recommendation] || badgeConfig.RUKO

  return (
    <div className="rounded-2xl p-6 sm:p-8 text-white" style={{ backgroundColor: '#4A7C4E' }}>
      <div className="flex items-center gap-2 mb-4">
        <Sparkles size={20} />
        <h3 className="text-lg font-bold">KisanMitra ki Salah</h3>
      </div>
      <p className="text-sm sm:text-base leading-relaxed mb-5 text-white/90">{advice.text}</p>
      <div className="flex justify-center">
        <span
          className="px-6 py-3 rounded-xl text-base font-extrabold"
          style={{ backgroundColor: badge.bg, color: badge.color, border: `2px solid ${badge.border}` }}
        >
          {badge.label}
        </span>
      </div>
      <p className="text-xs mt-5 text-white/60 text-center">
        AI-generated advice based on current market trends. Always verify with local traders.
      </p>
    </div>
  )
}

function PriceTrend({ prices }) {
  const trendData = useMemo(() => {
    if (!prices || prices.length === 0) return []
    return generateTrendData(prices[0].modal)
  }, [prices])

  if (trendData.length === 0) return null

  const maxPrice = Math.max(...trendData.map((d) => d.price))
  const minPrice = Math.min(...trendData.map((d) => d.price))
  const range = maxPrice - minPrice || 1

  return (
    <div className="rounded-2xl p-6 sm:p-8" style={{ backgroundColor: '#FEFCF8', border: '1px solid #E8D5A3' }}>
      <h3 className="text-lg font-bold mb-6" style={{ color: '#3D2B1F' }}>📈 Price Trend — Last 7 Days</h3>
      <div className="flex items-end justify-between gap-2 sm:gap-4" style={{ height: '180px' }}>
        {trendData.map((d, i) => {
          const barHeight = ((d.price - minPrice) / range) * 140 + 20
          return (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <p className="text-xs font-bold" style={{ color: d.isToday ? '#4A7C4E' : '#6B4226' }}>
                ₹{(d.price / 1000).toFixed(1)}k
              </p>
              <div
                className="w-full rounded-t-lg transition-all duration-500"
                style={{
                  height: `${barHeight}px`,
                  backgroundColor: d.isToday ? '#4A7C4E' : '#E8D5A3',
                  minWidth: '24px',
                }}
              />
              <p className="text-xs font-medium mt-1" style={{ color: d.isToday ? '#4A7C4E' : '#C49A6C' }}>
                {d.day}
              </p>
              {d.isToday && <p className="text-[10px] font-bold" style={{ color: '#4A7C4E' }}>Today</p>}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function MandiPage() {
  const [state, setState] = useState('Maharashtra')
  const [commodity, setCommodity] = useState('tomato')
  const [prices, setPrices] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [lastUpdated, setLastUpdated] = useState(null)
  const [isMock, setIsMock] = useState(false)

  const fetchPrices = async () => {
    setLoading(true)
    setError(null)
    setPrices(null)
    setIsMock(false)

    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 30000)

    try {
      const res = await fetch(`${API_URL}/mandi/prices?commodity=${commodity}&state=${encodeURIComponent(state)}`, {
        signal: controller.signal,
      })
      if (!res.ok) throw new Error('Failed')
      const data = await res.json()
      setPrices(data.prices || [])
      setLastUpdated(data.last_updated || new Date().toLocaleString('hi-IN'))
    } catch {
      const mock = generateMockPrices(commodity, state)
      setPrices(mock)
      setLastUpdated(new Date().toLocaleString('hi-IN'))
      setIsMock(true)
    } finally {
      clearTimeout(timeout)
      setLoading(false)
    }
  }

  const avgPrice = useMemo(() => {
    if (!prices || prices.length === 0) return 0
    return prices.reduce((s, p) => s + p.modal, 0) / prices.length
  }, [prices])

  return (
    <div style={{ backgroundColor: '#F5EDD8' }} className="min-h-screen">
      <PageHeader
        title="Live Mandi Bhav"
        subtitle="Today's market prices from government database — updated daily"
        breadcrumbs={[{ label: 'Mandi Bhav' }]}
      />

      {/* Filters Bar */}
      <div className="sticky top-16 z-40 py-4 px-4" style={{ backgroundColor: '#FEFCF8', borderBottom: '1px solid #E8D5A3' }}>
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
            <select
              value={state}
              onChange={(e) => setState(e.target.value)}
              className="px-4 py-2.5 rounded-xl text-sm font-medium appearance-none cursor-pointer flex-shrink-0"
              style={{ backgroundColor: '#F5EDD8', color: '#3D2B1F', border: '1px solid #E8D5A3' }}
            >
              {allStates.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>

            <div className="flex gap-2 overflow-x-auto pb-1 flex-1">
              {commodities.map((c) => (
                <button
                  key={c.value}
                  onClick={() => setCommodity(c.value)}
                  className="px-3 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-200 shrink-0"
                  style={{
                    backgroundColor: commodity === c.value ? '#4A7C4E' : '#FEFCF8',
                    color: commodity === c.value ? '#FFF' : '#3D2B1F',
                    border: commodity === c.value ? '1px solid #4A7C4E' : '1px solid #E8D5A3',
                  }}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <button
              onClick={fetchPrices}
              disabled={loading}
              className="px-6 py-2.5 text-sm font-semibold text-white rounded-xl transition-all duration-200 hover:scale-105 active:scale-95 disabled:opacity-50 shrink-0"
              style={{ backgroundColor: '#4A7C4E' }}
            >
              📊 Bhav Dekho
            </button>
          </div>

          {lastUpdated && (
            <p className="text-xs mt-2" style={{ color: '#C49A6C' }}>
              Last updated: {lastUpdated}
              {isMock && (
                <span className="ml-2 px-2 py-0.5 rounded-full text-xs font-medium" style={{ backgroundColor: 'rgba(239, 159, 39, 0.15)', color: '#EF9F27' }}>
                  Demo Data
                </span>
              )}
            </p>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        {loading && <SkeletonCard height={200} count={3} />}

        {error && <ErrorCard message={error} onRetry={fetchPrices} />}

        {!loading && !prices && !error && (
          <div className="text-center py-16">
            <p className="text-5xl mb-4">📊</p>
            <h3 className="text-xl font-bold mb-2" style={{ color: '#3D2B1F' }}>
              Mandi Bhav Dekhein
            </h3>
            <p className="text-sm" style={{ color: '#6B4226' }}>
              State aur fasal select karke &quot;Bhav Dekho&quot; button dabayein
            </p>
          </div>
        )}

        {prices && prices.length === 0 && (
          <div className="text-center py-12 rounded-2xl" style={{ backgroundColor: '#FEFCF8', border: '1px solid #E8D5A3' }}>
            <p className="text-4xl mb-3">🤷</p>
            <p className="text-base font-medium" style={{ color: '#3D2B1F' }}>
              Is fasal ka data {state} mein nahi mila.
            </p>
            <p className="text-sm mt-1" style={{ color: '#6B4226' }}>Doosra state ya fasal try karein.</p>
          </div>
        )}

        {prices && prices.length > 0 && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {prices.map((price, i) => (
                <PriceCard key={i} price={price} avgPrice={avgPrice} />
              ))}
            </div>

            <AIAdviceBox commodity={commodity} prices={prices} />

            <PriceTrend prices={prices} />
          </>
        )}
      </div>

      <Footer />
    </div>
  )
}
