import { useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import useMediaQuery from '../hooks/useMediaQuery'

export default function CustomCursor() {
  const enabled = useMediaQuery('(pointer: fine)')
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const rx = useSpring(x, { stiffness: 300, damping: 28 })
  const ry = useSpring(y, { stiffness: 300, damping: 28 })

  useEffect(() => {
    if (!enabled) return
    const move = (e) => { x.set(e.clientX); y.set(e.clientY) }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [enabled, x, y])

  if (!enabled) return null
  return (
    <>
      <motion.div className="cursor-ring" style={{ x: rx, y: ry }} />
      <motion.div className="cursor-dot" style={{ x, y }} />
    </>
  )
}
