import { motion } from 'framer-motion'

export default function AnimatedCard({ children, className = '', ...props }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6, boxShadow: '0 18px 32px rgba(0,0,0,0.12)' }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className={`bg-white/70 backdrop-blur-md border border-white/30 rounded-xl overflow-hidden ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  )
}
