import { useState, useEffect, useRef, useCallback } from 'react'
import { MapPin, AlertTriangle, CheckSquare, Square, CheckCheck } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorCard from '../components/ErrorCard'
import Footer from '../components/Footer'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'
const GEO_API = 'https://geocoding-api.open-meteo.com/v1/search'

const cropsOptions = [
  { value: 'wheat', label: 'Gehu (गेहूं)' },
  { value: 'rice', label: 'Chaawal (चावल)' },
  { value: 'tomato', label: 'Tamatar (टमाटर)' },
  { value: 'potato', label: 'Aalu (आलू)' },
  { value: 'corn', label: 'Makka (मक्का)' },
  { value: 'onion', label: 'Pyaaz (प्याज)' },
  { value: 'cotton', label: 'Kapas (कपास)' },
  { value: 'soybean', label: 'Soyabean (सोयाबीन)' },
]

function getWeatherEmoji(precip) {
  if (precip < 1) return '☀️'
  if (precip < 5) return '🌤️'
  if (precip < 15) return '🌧️'
  return '⛈️'
}

function generateMockWeather(city) {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const today = new Date()
  const forecast = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(today)
    date.setDate(date.getDate() + i)
    const precip = Math.random() * 20
    return {
      day: days[date.getDay()],
      date: `${date.getDate()}/${date.getMonth() + 1}`,
      maxTemp: Math.floor(28 + Math.random() * 12),
      minTemp: Math.floor(18 + Math.random() * 8),
      precipitation: Math.round(precip * 10) / 10,
      emoji: getWeatherEmoji(precip),
      isToday: i === 0,
    }
  })

  const taskTemplates = [
    { task: 'Aaj sinchai ka accha din hai', reason: 'Dhoop acchi hai, barish nahi hogi', priority: 'LOW' },
    { task: 'Spray karna avoid karein', reason: 'Tez hawa aur barish ke chances hain', priority: 'HIGH' },
    { task: 'Khaad daalne ka sahi samay', reason: 'Halki nami aur thandi raat — khaad absorb hogi', priority: 'MEDIUM' },
    { task: 'Fasal ki checking karein', reason: 'Barish ke baad disease ke chances badhte hain', priority: 'HIGH' },
    { task: 'Katai ki tayyari karein', reason: 'Agle 3 din mausam saaf hai — katai ke liye best', priority: 'MEDIUM' },
    { task: 'Paani ka intezaam karein', reason: 'Agle hafte garmi badhne wali hai', priority: 'LOW' },
    { task: 'Nayi buwai ke liye nami check karein', reason: 'Mitti mein nami ka level sahi lagta hai', priority: 'MEDIUM' },
  ]

  return {
    city,
    forecast,
    daily_tasks: taskTemplates.map((t, i) => ({
      ...t,
      day: forecast[i].day,
      date: forecast[i].date,
      id: `task-${i}`,
    })),
    warnings: forecast.some((f) => f.precipitation > 15)
      ? ['Bhaari barish ke chances hain — spray avoid karein', 'Naali ka paani saaf rakhein — waterlogging se bachein']
      : [],
    summary: `${city} mein is hafte mausam mila-jula rahega. Pehle 3 din dhoop rahegi — sinchai aur spray ka kaam kar lein. Baad mein barish ke chances hain, toh katai jaldi karein.`,
  }
}

function CitySearch({ city, setCity, onSelect }) {
  const [suggestions, setSuggestions] = useState([])
  const [showDropdown, setShowDropdown] = useState(false)
  const [searching, setSearching] = useState(false)
  const debounceRef = useRef(null)

  const searchCity = useCallback(async (query) => {
    if (query.length < 2) { setSuggestions([]); return }
    setSearching(true)
    try {
      const res = await fetch(`${GEO_API}?name=${encodeURIComponent(query)}&count=5&language=en`)
      if (!res.ok) throw new Error('Geo API failed')
      const data = await res.json()
      setSuggestions(data.results || [])
      setShowDropdown(true)
    } catch {
      setSuggestions([])
    } finally {
      setSearching(false)
    }
  }, [])

  const handleInput = (value) => {
    setCity(value)
    clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => searchCity(value), 500)
  }

  const handleSelect = (result) => {
    setCity(`${result.name}, ${result.admin1 || result.country}`)
    onSelect({ lat: result.latitude, lon: result.longitude, name: result.name })
    setShowDropdown(false)
    setSuggestions([])
  }

  return (
    <div className="relative">
      <div className="relative">
        <MapPin size={18} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: '#C49A6C' }} />
        <input
          type="text"
          value={city}
          onChange={(e) => handleInput(e.target.value)}
          onFocus={() => suggestions.length > 0 && setShowDropdown(true)}
          onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
          placeholder="Enter your city (e.g., Pune, Lucknow, Amritsar)"
          className="w-full pl-11 pr-4 py-3 rounded-xl text-sm font-medium placeholder:text-sm"
          style={{ backgroundColor: '#F5EDD8', color: '#3D2B1F', border: '1px solid #E8D5A3' }}
        />
        {searching && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2">
            <div className="w-4 h-4 border-2 rounded-full animate-spin" style={{ borderColor: '#E8D5A3', borderTopColor: '#4A7C4E' }} />
          </div>
        )}
      </div>

      {showDropdown && suggestions.length > 0 && (
        <div className="absolute z-50 w-full mt-1 rounded-xl shadow-lg overflow-hidden" style={{ backgroundColor: '#FEFCF8', border: '1px solid #E8D5A3' }}>
          {suggestions.map((s, i) => (
            <button
              key={i}
              onMouseDown={() => handleSelect(s)}
              className="w-full px-4 py-3 text-left text-sm transition-colors duration-150 hover:opacity-80 flex items-center gap-2"
              style={{ color: '#3D2B1F', borderBottom: i < suggestions.length - 1 ? '1px solid rgba(232,213,163,0.3)' : 'none' }}
            >
              <MapPin size={14} style={{ color: '#C49A6C' }} />
              <span className="font-medium">{s.name}</span>
              <span className="text-xs" style={{ color: '#6B4226' }}>{s.admin1 || ''}, {s.country}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function WeatherStrip({ forecast }) {
  return (
    <div className="overflow-x-auto pb-2 -mx-1">
      <div className="flex gap-3 px-1" style={{ minWidth: 'min-content' }}>
        {forecast.map((day, i) => (
          <div
            key={i}
            className="flex flex-col items-center p-3 sm:p-4 rounded-xl transition-all duration-200 shrink-0"
            style={{
              minWidth: '90px',
              backgroundColor: day.isToday ? '#FEFCF8' : 'rgba(254,252,248,0.5)',
              border: day.isToday ? '2px solid #4A7C4E' : '1px solid #E8D5A3',
            }}
          >
            <p className="text-xs font-bold mb-1" style={{ color: day.isToday ? '#4A7C4E' : '#6B4226' }}>
              {day.isToday ? 'Today' : day.day}
            </p>
            <p className="text-xs mb-2" style={{ color: '#C49A6C' }}>{day.date}</p>
            <p className="text-2xl mb-2">{day.emoji}</p>
            <p className="text-sm font-extrabold" style={{ color: day.maxTemp > 35 ? '#E24B4A' : '#3D2B1F' }}>
              {day.maxTemp}°
            </p>
            <p className="text-xs" style={{ color: '#4A7C9E' }}>{day.minTemp}°</p>
            <p className="text-[10px] mt-1.5 font-medium" style={{ color: '#6B4226' }}>{day.precipitation}mm</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function WarningBanner({ warnings }) {
  if (!warnings || warnings.length === 0) return null
  return (
    <div className="rounded-xl p-5" style={{ backgroundColor: 'rgba(239, 159, 39, 0.1)', border: '1px solid rgba(239, 159, 39, 0.3)' }}>
      <div className="flex items-center gap-2 mb-3">
        <AlertTriangle size={20} style={{ color: '#EF9F27' }} />
        <h3 className="text-base font-bold" style={{ color: '#3D2B1F' }}>⚠️ Weather Alert</h3>
      </div>
      <ul className="space-y-1.5">
        {warnings.map((w, i) => (
          <li key={i} className="flex items-start gap-2 text-sm" style={{ color: '#6B4226' }}>
            <span style={{ color: '#EF9F27' }}>•</span> {w}
          </li>
        ))}
      </ul>
    </div>
  )
}

function TaskSchedule({ tasks }) {
  const storageKey = 'kisanmitra-weather-tasks'
  const [doneTasks, setDoneTasks] = useState(() => {
    try { return JSON.parse(localStorage.getItem(storageKey)) || {} } catch { return {} }
  })

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(doneTasks))
  }, [doneTasks])

  const toggleTask = (id) => {
    setDoneTasks((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const markAllDone = () => {
    const all = {}
    tasks.forEach((t) => { all[t.id] = true })
    setDoneTasks(all)
  }

  const allDone = tasks.every((t) => doneTasks[t.id])

  const priorityColors = {
    HIGH: '#E24B4A',
    MEDIUM: '#EF9F27',
    LOW: '#4A7C4E',
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-lg font-bold" style={{ color: '#3D2B1F' }}>📋 7-Day Task Schedule</h3>
        <button
          onClick={markAllDone}
          disabled={allDone}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200 hover:scale-105 disabled:opacity-40"
          style={{ color: '#4A7C4E', border: '1px solid #4A7C4E' }}
        >
          <CheckCheck size={14} /> Mark all done
        </button>
      </div>
      <div className="space-y-3">
        {tasks.map((task) => {
          const isDone = doneTasks[task.id]
          return (
            <div
              key={task.id}
              className="rounded-xl p-4 transition-all duration-200"
              style={{
                backgroundColor: isDone ? 'rgba(232,213,163,0.15)' : '#FEFCF8',
                border: '1px solid #E8D5A3',
                borderLeft: `4px solid ${priorityColors[task.priority] || '#C49A6C'}`,
                opacity: isDone ? 0.6 : 1,
              }}
            >
              <div className="flex items-start gap-3">
                <button
                  onClick={() => toggleTask(task.id)}
                  className="shrink-0 mt-0.5 transition-colors duration-200"
                  style={{ color: isDone ? '#4A7C4E' : '#C49A6C' }}
                >
                  {isDone ? <CheckSquare size={20} /> : <Square size={20} />}
                </button>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="text-xs font-bold" style={{ color: '#4A7C4E' }}>
                      {task.day} ({task.date})
                    </span>
                  </div>
                  <p
                    className="text-sm sm:text-base font-medium mb-1"
                    style={{
                      color: '#3D2B1F',
                      textDecoration: isDone ? 'line-through' : 'none',
                    }}
                  >
                    {task.task}
                  </p>
                  <p className="text-xs" style={{ color: '#6B4226' }}>{task.reason}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function WeatherPage() {
  const [city, setCity] = useState('')
  const [location, setLocation] = useState(null)
  const [crop, setCrop] = useState('wheat')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  const handleLocationSelect = (loc) => {
    setLocation(loc)
  }

  const handleSearch = async () => {
    if (!city || !crop) return
    setLoading(true)
    setError(null)
    setResult(null)

    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 30000)

    try {
      const params = location
        ? `lat=${location.lat}&lon=${location.lon}&crop=${crop}`
        : `city=${encodeURIComponent(city)}&crop=${crop}`
      const res = await fetch(`${API_URL}/weather/advice?${params}`, { signal: controller.signal })
      if (!res.ok) throw new Error('Failed')
      const data = await res.json()
      if (data.forecast) {
        data.forecast = data.forecast.map((d, i) => ({
          ...d,
          emoji: getWeatherEmoji(d.precipitation || 0),
          isToday: i === 0,
        }))
      }
      setResult(data)
    } catch {
      setResult(generateMockWeather(location?.name || city))
    } finally {
      clearTimeout(timeout)
      setLoading(false)
    }
  }

  return (
    <div style={{ backgroundColor: '#F5EDD8' }} className="min-h-screen">
      <PageHeader
        title="Mausam Salah"
        subtitle="7-day farming schedule based on your local weather"
        breadcrumbs={[{ label: 'Mausam Salah' }]}
      />

      <div className="max-w-6xl mx-auto px-4 pb-16">
        {/* Input Card */}
        <div className="max-w-xl mx-auto mb-10">
          <div className="rounded-2xl p-6 sm:p-8 space-y-4" style={{ backgroundColor: '#FEFCF8', border: '1px solid #E8D5A3' }}>
            <CitySearch city={city} setCity={setCity} onSelect={handleLocationSelect} />

            <select
              value={crop}
              onChange={(e) => setCrop(e.target.value)}
              className="w-full px-4 py-3 rounded-xl text-sm font-medium appearance-none cursor-pointer"
              style={{ backgroundColor: '#F5EDD8', color: '#3D2B1F', border: '1px solid #E8D5A3' }}
            >
              {cropsOptions.map((c) => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </select>

            <button
              onClick={handleSearch}
              disabled={!city || loading}
              className="w-full py-3.5 text-white font-bold rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:hover:scale-100"
              style={{ backgroundColor: '#4A7C4E' }}
            >
              ☁️ Get Farming Plan
            </button>
          </div>
        </div>

        {loading && <LoadingSpinner message="Mausam aur farming plan tayyar ho raha hai..." />}
        {error && <ErrorCard message={error} onRetry={handleSearch} />}

        {result && (
          <div className="space-y-8">
            {/* Weather Strip */}
            <div>
              <h3 className="text-lg font-bold mb-4" style={{ color: '#3D2B1F' }}>
                🌤️ 7-Day Weather — {result.city || city}
              </h3>
              <WeatherStrip forecast={result.forecast} />
            </div>

            {/* Warnings */}
            <WarningBanner warnings={result.warnings} />

            {/* Task Schedule */}
            {result.daily_tasks && <TaskSchedule tasks={result.daily_tasks} />}

            {/* AI Summary */}
            {result.summary && (
              <div className="rounded-2xl p-6 sm:p-8 text-white" style={{ backgroundColor: '#4A7C4E' }}>
                <h3 className="text-lg font-bold mb-3">📝 Is Hafte ki Farming Summary</h3>
                <p className="text-sm sm:text-base leading-relaxed text-white/90">{result.summary}</p>
              </div>
            )}
          </div>
        )}

        {!loading && !result && !error && (
          <div className="text-center py-16">
            <p className="text-5xl mb-4">☁️</p>
            <h3 className="text-xl font-bold mb-2" style={{ color: '#3D2B1F' }}>Mausam Salah Lein</h3>
            <p className="text-sm" style={{ color: '#6B4226' }}>Apna shehar aur fasal select karke farming plan banayein</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}
