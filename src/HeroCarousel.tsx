import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

interface BurgerImage {
  src: string
  bg: string
  panel: string
}

const IMAGES: BurgerImage[] = [
  {
    src: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=900&fit=crop',
    bg: '#E63946',
    panel: '#F15B63',
  },
  {
    src: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&h=900&fit=crop',
    bg: '#F4A261',
    panel: '#F7B27A',
  },
  {
    src: 'https://images.unsplash.com/photo-1571091718764-3f1c2e5c5f27?w=600&h=900&fit=crop',
    bg: '#2A9D8F',
    panel: '#47B5A5',
  },
  {
    src: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=600&h=900&fit=crop',
    bg: '#E9C46A',
    panel: '#F2D17D',
  },
]

type Role = 'center' | 'left' | 'right' | 'back'

const TRANSITION = 'cubic-bezier(0.4, 0, 0.2, 1)'

function getRole(index: number, activeIndex: number): Role {
  if (index === activeIndex) return 'center'
  if (index === (activeIndex + 3) % 4) return 'left'
  if (index === (activeIndex + 1) % 4) return 'right'
  return 'back'
}

function getItemStyle(role: Role, isMobile: boolean): React.CSSProperties {
  const base: React.CSSProperties = {
    position: 'absolute',
    aspectRatio: '0.6 / 1',
    transition:
      `transform 650ms ${TRANSITION}, filter 650ms ${TRANSITION}, ` +
      `opacity 650ms ${TRANSITION}, left 650ms ${TRANSITION}`,
    willChange: 'transform, filter, opacity',
  }

  switch (role) {
    case 'center':
      return {
        ...base,
        left: '50%',
        bottom: isMobile ? '22%' : 0,
        height: isMobile ? '60%' : '92%',
        transform: `translateX(-50%) scale(${isMobile ? 1.25 : 1.68})`,
        filter: 'blur(0px)',
        opacity: 1,
        zIndex: 20,
      }
    case 'left':
      return {
        ...base,
        left: isMobile ? '20%' : '30%',
        bottom: isMobile ? '32%' : '12%',
        height: isMobile ? '16%' : '28%',
        transform: 'translateX(-50%) scale(1)',
        filter: 'blur(2px)',
        opacity: 0.85,
        zIndex: 10,
      }
    case 'right':
      return {
        ...base,
        left: isMobile ? '80%' : '70%',
        bottom: isMobile ? '32%' : '12%',
        height: isMobile ? '16%' : '28%',
        transform: 'translateX(-50%) scale(1)',
        filter: 'blur(2px)',
        opacity: 0.85,
        zIndex: 10,
      }
    case 'back':
      return {
        ...base,
        left: '50%',
        bottom: isMobile ? '32%' : '12%',
        height: isMobile ? '13%' : '22%',
        transform: 'translateX(-50%) scale(1)',
        filter: 'blur(4px)',
        opacity: 1,
        zIndex: 5,
      }
  }
}

const GRAIN_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3CfeComponentTransfer%3E%3CfeFuncA type='linear' slope='0.08'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 640 : false,
  )
  const lockTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    IMAGES.forEach((image) => {
      const img = new Image()
      img.src = image.src
    })
  }, [])

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    return () => {
      if (lockTimeout.current) clearTimeout(lockTimeout.current)
    }
  }, [])

  const navigate = (direction: 'next' | 'prev') => {
    if (isAnimating) return
    setIsAnimating(true)
    setActiveIndex((prev) =>
      direction === 'next' ? (prev + 1) % 4 : (prev + 3) % 4,
    )
    lockTimeout.current = setTimeout(() => setIsAnimating(false), 650)
  }

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{
        backgroundColor: IMAGES[activeIndex].bg,
        transition: `background-color 650ms ${TRANSITION}`,
        fontFamily: 'Inter, sans-serif',
      }}
    >
      <div className="relative w-full" style={{ height: '100vh', overflow: 'hidden' }}>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            zIndex: 50,
            opacity: 0.4,
            backgroundImage: `url("${GRAIN_SVG}")`,
            backgroundSize: '200px 200px',
            backgroundRepeat: 'repeat',
          }}
        />

        <div
          className="absolute inset-x-0 flex items-center justify-center pointer-events-none select-none"
          style={{
            zIndex: 2,
            top: '18%',
            fontFamily: "'Anton', sans-serif",
            fontSize: 'clamp(90px, 28vw, 380px)',
            fontWeight: 900,
            color: '#ffffff',
            opacity: 1,
            lineHeight: 1,
            textTransform: 'uppercase',
            letterSpacing: '-0.02em',
            whiteSpace: 'nowrap',
          }}
        >
          100% BEEF
        </div>

        <div
          className="absolute top-6 left-4 sm:left-8 text-xs font-semibold uppercase"
          style={{ zIndex: 60, color: '#ffffff', opacity: 0.9, letterSpacing: '0.18em' }}
        >
          MTNBURGER
        </div>

        <div className="absolute inset-0" style={{ zIndex: 3 }}>
          {IMAGES.map((image, index) => {
            const role = getRole(index, activeIndex)
            return (
              <div key={image.src} style={getItemStyle(role, isMobile)}>
                <img
                  src={image.src}
                  alt=""
                  draggable={false}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    objectPosition: 'bottom center',
                  }}
                />
              </div>
            )
          })}
        </div>

        <div
          className="absolute bottom-6 left-4 sm:bottom-20 sm:left-24"
          style={{ zIndex: 60, maxWidth: 320 }}
        >
          <p
            className="mb-2 sm:mb-3 text-base sm:text-[22px] font-bold uppercase tracking-widest"
            style={{ color: '#ffffff', opacity: 0.95, letterSpacing: '0.02em' }}
          >
            MTNBURGER CLASSIC
          </p>
          <p
            className="hidden sm:block text-xs sm:text-sm mb-4 sm:mb-5"
            style={{ color: '#ffffff', opacity: 0.85, lineHeight: 1.6 }}
          >
            The juiciest patty, fresh off the grill. Perfectly melted cheese, crisp
            veggies, and a toasted brioche bun. Crafted to crave. Order now.
          </p>
          <div className="flex items-center gap-3">
            <NavButton onClick={() => navigate('prev')} icon="left" />
            <NavButton onClick={() => navigate('next')} icon="right" />
          </div>
        </div>

        <a
          href="#"
          className="absolute bottom-6 right-4 sm:bottom-20 sm:right-10 flex items-center group"
          style={{
            zIndex: 60,
            fontFamily: "'Anton', sans-serif",
            fontSize: 'clamp(20px, 4vw, 56px)',
            fontWeight: 400,
            color: '#ffffff',
            letterSpacing: '-0.02em',
            lineHeight: 1,
            textTransform: 'uppercase',
            textDecoration: 'none',
          }}
        >
          <OrderNowLink />
        </a>
      </div>
    </div>
  )
}

function NavButton({
  onClick,
  icon,
}: {
  onClick: () => void
  icon: 'left' | 'right'
}) {
  const [hovered, setHovered] = useState(false)
  const Icon = icon === 'left' ? ArrowLeft : ArrowRight

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center"
      style={{
        backgroundColor: hovered ? 'rgba(255, 255, 255, 0.12)' : 'transparent',
        border: '2px solid #ffffff',
        color: '#ffffff',
        transform: hovered ? 'scale(1.08)' : 'scale(1)',
        transition: 'transform 150ms, background-color 150ms',
        cursor: 'pointer',
      }}
    >
      <Icon size={26} strokeWidth={2.25} />
    </button>
  )
}

function OrderNowLink() {
  const [hovered, setHovered] = useState(false)
  return (
    <span
      className="flex items-center"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ opacity: hovered ? 1 : 0.95, transition: 'opacity 200ms' }}
    >
      ORDER NOW
      <ArrowRight className="w-5 h-5 sm:w-8 sm:h-8 ml-2" strokeWidth={2.25} />
    </span>
  )
}
