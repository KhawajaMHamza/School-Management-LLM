export default function GlassPanel({ children, className = '' }) {
  return (
    <div className={`bg-white/20 border border-white/30 backdrop-blur-xl rounded-2xl shadow-sm ${className}`}>
      {children}
    </div>
  )
}
