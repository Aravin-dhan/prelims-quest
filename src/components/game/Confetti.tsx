import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

const COLORS = ['#FF9933', '#10B981', '#3B82F6', '#F472B6', '#A78BFA', '#FBBF24', '#EC4899', '#06B6D4']
const SHAPES = ['circle', 'square', 'triangle']

interface Particle {
  id: number
  x: number
  y: number
  color: string
  shape: string
  rotation: number
  size: number
  delay: number
  duration: number
  xOffset: number
}

export const Confetti = ({ trigger, count = 60 }: { trigger: number; count?: number }) => {
  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    const newParticles: Particle[] = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: -10,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
      rotation: Math.random() * 360,
      size: 6 + Math.random() * 12,
      delay: Math.random() * 0.4,
      duration: 1.5 + Math.random() * 2,
      xOffset: (Math.random() - 0.5) * 60,
    }))
    setParticles(newParticles)
  }, [trigger, count])

  if (!particles.length) return null

  return (
    <AnimatePresence>
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-50" aria-hidden="true">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              backgroundColor: p.shape === 'triangle' || p.shape === 'circle' ? p.color : 'transparent',
              border: p.shape === 'square' ? `2px solid ${p.color}` : 'none',
              borderRadius: p.shape === 'circle' ? '50%' : p.shape === 'square' ? '2px' : '0',
              transform: `rotate(${p.rotation}deg)`,
              clipPath: p.shape === 'triangle' ? 'polygon(50% 0%, 0% 100%, 100% 100%)' : undefined,
            }}
            initial={{ opacity: 1, y: 0, rotate: p.rotation }}
            animate={{
              y: 100 + Math.random() * 50,
              x: [p.xOffset, -p.xOffset, p.xOffset * 0.5, 0],
              rotate: p.rotation + (Math.random() > 0.5 ? 720 : -720),
              opacity: 0,
            }}
            transition={{
              delay: p.delay,
              duration: p.duration,
              ease: 'easeOut',
            }}
            exit={{ opacity: 0 }}
          />
        ))}
      </div>
    </AnimatePresence>
  )
}

export const ConfettiBurst = ({ x, y, count = 30, colors = COLORS }: { x: number; y: number; count?: number; colors?: string[] }) => {
  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    const newParticles: Particle[] = Array.from({ length: count }, (_, i) => ({
      id: i,
      x,
      y,
      color: colors[Math.floor(Math.random() * colors.length)],
      shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
      rotation: Math.random() * 360,
      size: 8 + Math.random() * 10,
      delay: Math.random() * 0.2,
      duration: 1 + Math.random() * 1.5,
      xOffset: (Math.random() - 0.5) * 100,
    }))
    setParticles(newParticles)
  }, [x, y, count, colors])

  if (!particles.length) return null

  return (
    <AnimatePresence>
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-50" aria-hidden="true">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              backgroundColor: p.shape === 'triangle' || p.shape === 'circle' ? p.color : 'transparent',
              border: p.shape === 'square' ? `2px solid ${p.color}` : 'none',
              borderRadius: p.shape === 'circle' ? '50%' : p.shape === 'square' ? '2px' : '0',
              transform: `rotate(${p.rotation}deg)`,
              clipPath: p.shape === 'triangle' ? 'polygon(50% 0%, 0% 100%, 100% 100%)' : undefined,
            }}
            initial={{ opacity: 1, scale: 1, rotate: p.rotation }}
            animate={{
              x: p.xOffset,
              y: p.xOffset * 0.5 + 50,
              rotate: p.rotation + 360,
              scale: 0,
              opacity: 0,
            }}
            transition={{
              delay: p.delay,
              duration: p.duration,
              ease: 'easeOut',
            }}
            exit={{ opacity: 0 }}
          />
        ))}
      </div>
    </AnimatePresence>
  )
}