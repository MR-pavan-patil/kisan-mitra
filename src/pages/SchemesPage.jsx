import { useState, useMemo } from 'react'
import { ExternalLink, Copy, Check, ChevronDown, ChevronUp } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorCard from '../components/ErrorCard'
import Footer from '../components/Footer'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const allStates = [
  'Andhra Pradesh','Assam','Bihar','Chhattisgarh','Gujarat','Haryana',
  'Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh',
  'Maharashtra','Odisha','Punjab','Rajasthan','Tamil Nadu','Telangana',
  'Uttar Pradesh','Uttarakhand','West Bengal',
]

const cropsList = [
  { value: 'wheat', label: 'Gehu (गेहूं)' },
  { value: 'rice', label: 'Chaawal (चावल)' },
  { value: 'tomato', label: 'Tamatar (टमाटर)' },
  { value: 'potato', label: 'Aalu (आलू)' },
  { value: 'cotton', label: 'Kapas (कपास)' },
  { value: 'soybean', label: 'Soyabean (सोयाबीन)' },
  { value: 'sugarcane', label: 'Ganna (गन्ना)' },
]

const incomeOptions = [
  { value: 'below_1', label: 'Below ₹1 Lakh' },
  { value: '1_2', label: '₹1-2 Lakh' },
  { value: '2_5', label: '₹2-5 Lakh' },
  { value: 'above_5', label: 'Above ₹5 Lakh' },
]

const schemes = [
  {
    id: 'pmkisan',
    name: 'PM-KISAN Samman Nidhi',
    nameHindi: 'पीएम किसान सम्मान निधि',
    category: 'Subsidy',
    benefit: '₹6,000 har saal — 3 kisht mein seedha bank account mein',
    whoCanApply: 'Sabhi kisan jinke paas zameen hai (2 hectare tak)',
    documents: ['Aadhaar Card', 'Bank Passbook', 'Khasra/Khatauni (Zameen ka proof)', 'Mobile Number'],
    deadline: 'Hamesha open — koi deadline nahi',
    applyLink: 'https://pmkisan.gov.in',
    eligibility: (data) => data.land_acres <= 5,
    reason: 'Aapki zameen 5 acre se kam hai — eligible hain',
    rejectReason: 'Zameen 5 acre se zyada hai',
  },
  {
    id: 'pmfby',
    name: 'PM Fasal Bima Yojana (PMFBY)',
    nameHindi: 'पीएम फसल बीमा योजना',
    category: 'Insurance',
    benefit: 'Fasal ka bima — barish, baadh, keede se nuksan hone par pura muavza',
    whoCanApply: 'Sabhi kisan jo bank se loan lete hain ya voluntary apply karte hain',
    documents: ['Aadhaar Card', 'Bank Account', 'Zameen ka proof', 'Buwai certificate'],
    deadline: 'Kharif: July tak | Rabi: December tak',
    applyLink: 'https://pmfby.gov.in',
    eligibility: () => true,
    reason: 'Sabhi kisan eligible hain — abhi apply karein',
    rejectReason: '',
  },
  {
    id: 'kcc',
    name: 'Kisan Credit Card (KCC)',
    nameHindi: 'किसान क्रेडिट कार्ड',
    category: 'Loan',
    benefit: 'Sirf 4% interest pe loan — ₹3 lakh tak bina guarantee ke',
    whoCanApply: 'Sabhi kisan, tenant farmers, sharecroppers bhi',
    documents: ['Aadhaar Card', 'PAN Card', 'Zameen ka proof', 'Passport photo', '7/12 Extract'],
    deadline: 'Hamesha open',
    applyLink: 'https://www.pmkisan.gov.in/KCCForm',
    eligibility: (data) => !data.has_kisan_card,
    reason: 'Aapke paas KCC nahi hai — abhi apply karein',
    rejectReason: 'Aapke paas pehle se KCC hai',
  },
  {
    id: 'shc',
    name: 'Soil Health Card Scheme',
    nameHindi: 'मृदा स्वास्थ्य कार्ड',
    category: 'Training',
    benefit: 'Free mitti ki jaanch — kaunsa khaad daalna hai AI batayega',
    whoCanApply: 'Sabhi kisan — koi bhi apply kar sakta hai',
    documents: ['Aadhaar Card', 'Zameen ka location details'],
    deadline: 'Hamesha open',
    applyLink: 'https://soilhealth.dac.gov.in',
    eligibility: () => true,
    reason: 'Sabhi kisan ke liye free hai',
    rejectReason: '',
  },
  {
    id: 'pmksy',
    name: 'PM Krishi Sinchayee Yojana',
    nameHindi: 'पीएम कृषि सिंचाई योजना',
    category: 'Subsidy',
    benefit: '55-75% subsidy drip/sprinkler irrigation pe — paani bachao, fasal badhao',
    whoCanApply: 'Sabhi kisan — SC/ST ko 75%, General ko 55% subsidy',
    documents: ['Aadhaar Card', 'Zameen ka proof', 'Bank Account', 'Quotation from irrigation company'],
    deadline: 'State wise — apne state ki website dekhein',
    applyLink: 'https://pmksy.gov.in',
    eligibility: (data) => data.land_acres >= 0.5,
    reason: 'Aapki zameen 0.5 acre se zyada hai — eligible hain',
    rejectReason: 'Minimum 0.5 acre zameen chahiye',
  },
  {
    id: 'enam',
    name: 'e-NAM (National Agriculture Market)',
    nameHindi: 'ई-नाम राष्ट्रीय कृषि बाजार',
    category: 'Market',
    benefit: 'Online mandi — poore desh mein apni fasal bechein, sabse accha bhav milega',
    whoCanApply: 'Sabhi kisan aur traders — registration free hai',
    documents: ['Aadhaar Card', 'Bank Account', 'Mobile Number'],
    deadline: 'Hamesha open',
    applyLink: 'https://enam.gov.in',
    eligibility: () => true,
    reason: 'Sabhi ke liye open hai — free registration',
    rejectReason: '',
  },
]

const categoryColors = {
  Subsidy: { bg: 'rgba(74,124,78,0.12)', color: '#4A7C4E', border: 'rgba(74,124,78,0.3)' },
  Loan: { bg: 'rgba(74,124,158,0.12)', color: '#4A7C9E', border: 'rgba(74,124,158,0.3)' },
  Insurance: { bg: 'rgba(124,74,124,0.12)', color: '#7C4A7C', border: 'rgba(124,74,124,0.3)' },
  Market: { bg: 'rgba(196,154,108,0.15)', color: '#6B4226', border: 'rgba(196,154,108,0.3)' },
  Training: { bg: 'rgba(143,186,116,0.15)', color: '#4A7C4E', border: 'rgba(143,186,116,0.3)' },
}

const categories = ['All', 'Subsidy', 'Loan', 'Insurance', 'Market', 'Training']

function getSeasonalTips() {
  const month = new Date().getMonth()
  if (month >= 0 && month <= 2) {
    return [
      { emoji: '🌾', title: 'Rabi Katai ka Samay', desc: 'Gehu aur sarso ki katai February-March mein karein. Sahi samay pe katai se quality acchi milegi.', tag: 'Jan-Mar' },
      { emoji: '💧', title: 'Sinchai Manage Karein', desc: 'Last sinchai March mein do. Over-watering se bachein — dana kamzor hota hai.', tag: 'Jan-Mar' },
      { emoji: '🐛', title: 'Keede par Nazar', desc: 'Aphid aur army worm ke liye regular checking karein. Jaldi spray karein.', tag: 'Jan-Mar' },
    ]
  }
  if (month >= 3 && month <= 5) {
    return [
      { emoji: '☀️', title: 'Garmi mein Paani Bachao', desc: 'Mulching karein, drip irrigation lagayein. Paani ka wastage kam karein.', tag: 'Apr-Jun' },
      { emoji: '🦗', title: 'Pest Control', desc: 'Garmi mein keede zyada aate hain. Neem-based spray use karein — organic aur effective.', tag: 'Apr-Jun' },
      { emoji: '🌱', title: 'Kharif ki Tayyari', desc: 'June mein baarish aane se pehle khet tayyar karein. Mitti ki jaanch karwa lein.', tag: 'Apr-Jun' },
    ]
  }
  if (month >= 6 && month <= 8) {
    return [
      { emoji: '🌧️', title: 'Kharif Buwai', desc: 'Dhaan, soybean, makka ki buwai June-July mein karein. Baarish ka faayda uthayein.', tag: 'Jul-Sep' },
      { emoji: '🌊', title: 'Waterlogging se Bachein', desc: 'Naali saaf rakhein. Khet mein paani na bharne dein — root rot hota hai.', tag: 'Jul-Sep' },
      { emoji: '🧪', title: 'Khaad ka Sahi Use', desc: 'DAP buwai ke samay, Urea 3 hafte baad. Soil Health Card ke hisaab se khaad daalein.', tag: 'Jul-Sep' },
    ]
  }
  return [
    { emoji: '🌾', title: 'Rabi ki Tayyari', desc: 'October mein gehu, chana, sarso ki buwai ki tayyari shuru karein.', tag: 'Oct-Dec' },
    { emoji: '🔬', title: 'Mitti ki Jaanch', desc: 'Buwai se pehle soil testing karwa lein. Soil Health Card free mein milta hai.', tag: 'Oct-Dec' },
    { emoji: '📋', title: 'Bima Karwa Lein', desc: 'Rabi fasal ka PMFBY bima December tak karwa lein. Koi bhi nuksaan cover hoga.', tag: 'Oct-Dec' },
  ]
}

function SchemeCard({ scheme, eligibilityResult }) {
  const [expanded, setExpanded] = useState(false)
  const [copied, setCopied] = useState(false)
  const catStyle = categoryColors[scheme.category] || categoryColors.Subsidy

  const handleCopy = async () => {
    const text = `${scheme.name}\n${scheme.benefit}\nApply: ${scheme.applyLink}`
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch { /* ignore */ }
  }

  return (
    <div className="rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-lg" style={{ backgroundColor: '#FEFCF8', border: '1px solid #E8D5A3' }}>
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3 mb-4">
          <h3 className="text-base sm:text-lg font-bold leading-tight" style={{ color: '#3D2B1F' }}>
            {scheme.nameHindi}
            <span className="block text-sm font-medium mt-0.5" style={{ color: '#6B4226' }}>{scheme.name}</span>
          </h3>
          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold shrink-0" style={{ backgroundColor: catStyle.bg, color: catStyle.color, border: `1px solid ${catStyle.border}` }}>
            {scheme.category}
          </span>
        </div>

        <div className="rounded-xl p-3.5 mb-4" style={{ backgroundColor: 'rgba(143,186,116,0.12)', border: '1px solid rgba(143,186,116,0.2)' }}>
          <p className="text-xs font-semibold mb-1" style={{ color: '#4A7C4E' }}>What you get:</p>
          <p className="text-sm font-bold" style={{ color: '#3D2B1F' }}>{scheme.benefit}</p>
        </div>

        {eligibilityResult && (
          <div className="flex items-center gap-2 mb-4 text-sm" style={{ color: eligibilityResult.eligible ? '#4A7C4E' : '#E24B4A' }}>
            <span>{eligibilityResult.eligible ? '✅' : '❌'}</span>
            <span className="font-medium">{eligibilityResult.eligible ? eligibilityResult.reason : eligibilityResult.rejectReason}</span>
          </div>
        )}

        <button onClick={() => setExpanded(!expanded)} className="flex items-center gap-1.5 text-xs font-semibold mb-4 transition-opacity hover:opacity-70" style={{ color: '#6B4226' }}>
          {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          Eligibility & Documents
        </button>

        {expanded && (
          <div className="space-y-3 mb-4 p-4 rounded-xl" style={{ backgroundColor: 'rgba(232,213,163,0.15)' }}>
            <div>
              <p className="text-xs font-bold mb-1" style={{ color: '#3D2B1F' }}>Kaun apply kar sakta hai:</p>
              <p className="text-xs" style={{ color: '#6B4226' }}>{scheme.whoCanApply}</p>
            </div>
            <div>
              <p className="text-xs font-bold mb-1" style={{ color: '#3D2B1F' }}>Documents:</p>
              <ul className="space-y-0.5">
                {scheme.documents.map((d, i) => (
                  <li key={i} className="text-xs flex items-center gap-1.5" style={{ color: '#6B4226' }}>
                    <span style={{ color: '#4A7C4E' }}>•</span> {d}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-bold mb-1" style={{ color: '#3D2B1F' }}>Deadline:</p>
              <p className="text-xs" style={{ color: '#6B4226' }}>{scheme.deadline}</p>
            </div>
          </div>
        )}

        <div className="flex gap-2">
          <a href={scheme.applyLink} target="_blank" rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 text-sm font-semibold text-white rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-95"
            style={{ backgroundColor: '#4A7C4E' }}
          >
            Apply Now <ExternalLink size={14} />
          </a>
          <button onClick={handleCopy}
            className="px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 hover:scale-105"
            style={{ color: '#6B4226', border: '1px solid #E8D5A3' }}
          >
            {copied ? <Check size={16} style={{ color: '#4A7C4E' }} /> : <Copy size={16} />}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function SchemesPage() {
  const [state, setState] = useState('')
  const [crop, setCrop] = useState('')
  const [landAcres, setLandAcres] = useState('')
  const [income, setIncome] = useState('')
  const [hasKisanCard, setHasKisanCard] = useState(null)
  const [activeCategory, setActiveCategory] = useState('All')
  const [eligibilityResults, setEligibilityResults] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const tips = useMemo(() => getSeasonalTips(), [])

  const filteredSchemes = useMemo(() => {
    if (activeCategory === 'All') return schemes
    return schemes.filter((s) => s.category === activeCategory)
  }, [activeCategory])

  const checkEligibility = async () => {
    if (!state || !crop) return
    setLoading(true)
    setError(null)
    setEligibilityResults(null)

    const formData = {
      state,
      crop,
      land_acres: parseFloat(landAcres) || 1,
      annual_income: income,
      has_kisan_card: hasKisanCard === true,
    }

    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 30000)

    try {
      const res = await fetch(`${API_URL}/schemes/eligibility`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
        signal: controller.signal,
      })
      if (!res.ok) throw new Error('Failed')
      const data = await res.json()
      setEligibilityResults(data.results)
    } catch {
      const results = {}
      schemes.forEach((s) => {
        const eligible = s.eligibility(formData)
        results[s.id] = {
          eligible,
          reason: eligible ? s.reason : '',
          rejectReason: !eligible ? s.rejectReason : '',
        }
      })
      setEligibilityResults(results)
    } finally {
      clearTimeout(timeout)
      setLoading(false)
    }
  }

  const eligibleCount = eligibilityResults
    ? Object.values(eligibilityResults).filter((r) => r.eligible).length
    : null

  return (
    <div style={{ backgroundColor: '#F5EDD8' }} className="min-h-screen">
      <PageHeader
        title="Sarkar Yojana Finder"
        subtitle="Find government schemes you are eligible for — with direct apply links"
        badge={`${schemes.length} Active Schemes Available`}
        breadcrumbs={[{ label: 'Sarkar Yojana' }]}
      />

      <div className="max-w-6xl mx-auto px-4 pb-16 space-y-10">
        {/* Eligibility Checker */}
        <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: '#FEFCF8', border: '1px solid #E8D5A3', borderTop: '4px solid #4A7C4E' }}>
          <div className="p-6 sm:p-8">
            <h2 className="text-xl font-bold mb-6" style={{ color: '#3D2B1F' }}>
              ✅ Check Your Eligibility in 30 Seconds
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
              <select value={state} onChange={(e) => setState(e.target.value)}
                className="w-full px-4 py-3 rounded-xl text-sm font-medium appearance-none cursor-pointer"
                style={{ backgroundColor: '#F5EDD8', color: '#3D2B1F', border: '1px solid #E8D5A3' }}
              >
                <option value="">State chunein *</option>
                {allStates.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>

              <select value={crop} onChange={(e) => setCrop(e.target.value)}
                className="w-full px-4 py-3 rounded-xl text-sm font-medium appearance-none cursor-pointer"
                style={{ backgroundColor: '#F5EDD8', color: '#3D2B1F', border: '1px solid #E8D5A3' }}
              >
                <option value="">Main fasal chunein *</option>
                {cropsList.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
              </select>

              <input type="number" value={landAcres} onChange={(e) => setLandAcres(e.target.value)}
                placeholder="Zameen kitni hai? (acres)" min="0.1" step="0.1"
                className="w-full px-4 py-3 rounded-xl text-sm font-medium placeholder:text-sm"
                style={{ backgroundColor: '#F5EDD8', color: '#3D2B1F', border: '1px solid #E8D5A3' }}
              />

              <select value={income} onChange={(e) => setIncome(e.target.value)}
                className="w-full px-4 py-3 rounded-xl text-sm font-medium appearance-none cursor-pointer"
                style={{ backgroundColor: '#F5EDD8', color: '#3D2B1F', border: '1px solid #E8D5A3' }}
              >
                <option value="">Annual income</option>
                {incomeOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>

            <div className="mb-6">
              <p className="text-sm font-medium mb-2" style={{ color: '#3D2B1F' }}>Kya aapke paas Kisan Credit Card hai?</p>
              <div className="flex gap-3">
                {[true, false].map((val) => (
                  <button key={String(val)} onClick={() => setHasKisanCard(val)}
                    className="px-5 py-2 rounded-full text-sm font-medium transition-all duration-200"
                    style={{
                      backgroundColor: hasKisanCard === val ? '#4A7C4E' : '#FEFCF8',
                      color: hasKisanCard === val ? '#FFF' : '#3D2B1F',
                      border: hasKisanCard === val ? '1px solid #4A7C4E' : '1px solid #E8D5A3',
                    }}
                  >
                    {val ? 'Haan' : 'Nahi'}
                  </button>
                ))}
              </div>
            </div>

            <button onClick={checkEligibility} disabled={!state || !crop || loading}
              className="w-full py-4 text-white font-bold text-base rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-95 disabled:opacity-50"
              style={{ backgroundColor: '#4A7C4E', height: '56px' }}
            >
              {loading ? '⏳ Checking...' : '✅ Check Eligibility'}
            </button>

            {loading && <LoadingSpinner message="Eligibility check ho rahi hai..." />}
            {error && <ErrorCard message={error} onRetry={checkEligibility} />}

            {eligibilityResults && (
              <div className="mt-6 p-4 rounded-xl" style={{ backgroundColor: 'rgba(143,186,116,0.1)', border: '1px solid rgba(143,186,116,0.2)' }}>
                <p className="text-sm font-bold" style={{ color: '#4A7C4E' }}>
                  🎉 Aap {eligibleCount} out of {schemes.length} schemes ke liye eligible hain!
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className="px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 shrink-0"
              style={{
                backgroundColor: activeCategory === cat ? '#4A7C4E' : '#FEFCF8',
                color: activeCategory === cat ? '#FFF' : '#3D2B1F',
                border: activeCategory === cat ? '1px solid #4A7C4E' : '1px solid #E8D5A3',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Scheme Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {filteredSchemes.map((scheme) => (
            <SchemeCard
              key={scheme.id}
              scheme={scheme}
              eligibilityResult={eligibilityResults ? eligibilityResults[scheme.id] : null}
            />
          ))}
        </div>

        {/* Seasonal Tips */}
        <div>
          <h2 className="text-2xl font-extrabold mb-6" style={{ color: '#3D2B1F' }}>🌱 Seasonal Farming Tips</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {tips.map((tip, i) => (
              <div key={i} className="rounded-xl p-5" style={{ backgroundColor: '#FEFCF8', border: '1px solid #E8D5A3' }}>
                <p className="text-3xl mb-3">{tip.emoji}</p>
                <h3 className="text-base font-bold mb-2" style={{ color: '#3D2B1F' }}>{tip.title}</h3>
                <p className="text-sm leading-relaxed mb-3" style={{ color: '#6B4226' }}>{tip.desc}</p>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold" style={{ backgroundColor: 'rgba(143,186,116,0.15)', color: '#4A7C4E' }}>
                  {tip.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
