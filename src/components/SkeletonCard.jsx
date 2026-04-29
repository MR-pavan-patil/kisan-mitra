export default function SkeletonCard({ height = 180, count = 3 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="rounded-2xl overflow-hidden"
          style={{
            backgroundColor: '#FEFCF8',
            border: '1px solid #E8D5A3',
            height: `${height}px`,
          }}
        >
          <div className="animate-pulse h-full p-5 flex flex-col gap-3">
            {/* Top bar */}
            <div className="h-3 rounded-full w-1/3" style={{ backgroundColor: '#E8D5A3' }} />
            {/* Title */}
            <div className="h-5 rounded-full w-3/4" style={{ backgroundColor: '#E8D5A3' }} />
            {/* Content lines */}
            <div className="flex-1 flex flex-col gap-2 mt-2">
              <div className="h-3 rounded-full w-full" style={{ backgroundColor: 'rgba(232, 213, 163, 0.5)' }} />
              <div className="h-3 rounded-full w-5/6" style={{ backgroundColor: 'rgba(232, 213, 163, 0.5)' }} />
              <div className="h-3 rounded-full w-2/3" style={{ backgroundColor: 'rgba(232, 213, 163, 0.5)' }} />
            </div>
            {/* Bottom bar */}
            <div className="h-8 rounded-lg w-1/2 mt-auto" style={{ backgroundColor: 'rgba(232, 213, 163, 0.4)' }} />
          </div>
        </div>
      ))}
    </div>
  )
}
