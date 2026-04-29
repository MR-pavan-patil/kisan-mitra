import { Loader2 } from 'lucide-react'

export default function LoadingSpinner({ message = 'Loading...', size = 32 }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-12">
      <Loader2
        size={size}
        className="animate-spin"
        style={{ color: '#4A7C4E' }}
      />
      <p
        className="text-sm font-medium animate-pulse"
        style={{ color: '#6B4226' }}
      >
        {message}
      </p>
    </div>
  )
}
