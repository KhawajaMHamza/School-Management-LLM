export default function DataTable({ title, children, className = '' }) {
  return (
    <div className={`w-full overflow-x-auto bg-white/70 border border-white/30 backdrop-blur-md rounded-xl ${className}`}>
      {title && <div className="px-4 py-3 border-b border-white/30 font-semibold text-slate-700">{title}</div>}
      <div className="min-w-full">{children}</div>
    </div>
  )
}
