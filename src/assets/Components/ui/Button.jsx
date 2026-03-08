import { motion } from 'framer-motion'

export default function Button({ children, className = '', ...props }) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md font-semibold transition ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  )
}
