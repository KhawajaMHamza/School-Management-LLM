import { useEffect, useState } from 'react'

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    const move = (e) => setPosition({ x: e.clientX, y: e.clientY })
    const over = () => setHovered(true)
    const out = () => setHovered(false)

    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)
    window.addEventListener('mouseout', out)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
      window.removeEventListener('mouseout', out)
    }
  }, [])

  return (
    <div
      style={{
        left: position.x - 12,
        top: position.y - 12,
      }}
      className={`pointer-events-none fixed z-50 h-6 w-6 rounded-full border border-indigo-500 bg-indigo-500/25 transition-all ${hovered ? 'scale-125' : 'scale-100'}`}
    />
  )
}
