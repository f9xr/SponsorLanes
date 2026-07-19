import { useRef, useState, ReactNode } from 'react'

interface MagnetProps {
  padding?: number
  strength?: number
  activeTransition?: string
  inactiveTransition?: string
  children: ReactNode
  className?: string
}

export default function Magnet({
  padding = 150,
  strength = 3,
  activeTransition = 'transform 0.3s ease-out',
  inactiveTransition = 'transform 0.6s ease-in-out',
  children,
  className,
}: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [transform, setTransform] = useState('')
  const [isTransitioning, setIsTransitioning] = useState(false)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    const x = e.clientX - centerX
    const y = e.clientY - centerY

    const distX = Math.abs(x) - rect.width / 2
    const distY = Math.abs(y) - rect.height / 2
    const dist = Math.max(distX, distY)

    if (dist < padding) {
      setIsTransitioning(true)
      setTransform(`translate3d(${x / strength}px, ${y / strength}px, 0)`)
    }
  }

  const handleMouseLeave = () => {
    setIsTransitioning(false)
    setTransform('translate3d(0, 0, 0)')
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      style={{
        transform,
        willChange: 'transform',
        transition: isTransitioning ? activeTransition : inactiveTransition,
      }}
    >
      {children}
    </div>
  )
}
