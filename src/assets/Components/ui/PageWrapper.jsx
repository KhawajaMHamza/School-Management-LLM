export default function PageWrapper({ children, className = '', background }) {
  return (
    <div className={`min-h-screen ${background ?? 'bg-gradient-to-br from-slate-50 via-white to-indigo-50'} ${className}`}>
      {children}
    </div>
  )
}
