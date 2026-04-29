import { AlertTriangle, RefreshCw } from 'lucide-react'

export default function ErrorCard({ message = '😔 Kuch gadbad ho gayi — dobara try karo.', onRetry }) {
  return (
    <div
      className="flex flex-col items-center gap-4 p-6 rounded-2xl text-center"
      style={{
        backgroundColor: 'rgba(220, 38, 38, 0.06)',
        border: '1px solid rgba(220, 38, 38, 0.2)',
      }}
    >
      <AlertTriangle size={36} style={{ color: '#DC2626' }} className="opacity-70" />
      <p className="text-sm font-medium leading-relaxed" style={{ color: '#6B4226' }}>
        {message}
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl text-white transition-all duration-200 hover:scale-105 active:scale-95"
          style={{ backgroundColor: '#4A7C4E' }}
        >
          <RefreshCw size={16} />
          Dobara Try Karo
        </button>
      )}
    </div>
  )
}
