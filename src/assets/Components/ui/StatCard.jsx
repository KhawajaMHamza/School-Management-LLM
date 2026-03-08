import { motion } from 'framer-motion'

export default function StatCard({ title, value, icon, className = '' }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={`bg-white/70 border border-white/30 backdrop-blur-md rounded-xl p-5 shadow-sm flex items-start gap-3 ${className}`}
    >
      {icon && <div className="text-3xl text-indigo-600">{icon}</div>}
      <div>
        <div className="text-xs uppercase tracking-wide text-gray-500">{title}</div>
        <div className="text-2xl font-semibold text-slate-900">{value}</div>
      </div>
    </motion.div>
  )
}
