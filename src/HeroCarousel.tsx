import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import logo from './assets/mountain-burger-logo.png'
import beefBurger from './assets/beef-burger.jpg'
import camelBeefBurger from './assets/camel-beef-burger.jpg'
import crispyChickenBurger from './assets/crispy-chicken-burger.jpg'
import cheetosBeefBurger from './assets/cheetos-chicken-burger.jpg'

interface MenuItem {
  src: string
  name: string
  protein: string
  price: number
  description: string
}

const MENU: MenuItem[] = [
  {
    src: beefBurger,
    name: 'Beef Burger',
    protein: 'BEEF',
    price: 25,
    description: 'Classic beef burger & fries + drink.',
  },
  {
    src: camelBeefBurger,
    name: 'Camel Beef Burger',
    protein: 'CAMEL',
    price: 30,
    description: 'Camel beef, cheese, veggies & fries + drink.',
  },
  {
    src: crispyChickenBurger,
    name: 'Crispy Chicken Burger',
    protein: 'CHICKEN',
    price: 25,
    description: 'Crispy chicken fillet burger + drink.',
  },
  {
    src: cheetosBeefBurger,
    name: 'Cheetos Beef Burger',
    protein: 'CHEETOS',
    price: 25,
    description: 'Beef burger with crunchy Cheetos + drink.',
  },
]

const YELLOW = '#FFD60A'
const INK = '#111111'
const WHATSAPP_NUMBER = '971567227221'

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
    aspectRatio: '0.68 / 1',
    borderRadius: 24,
    overflow: 'hidden',
    transition:
      `transform 650ms ${TRANSITION}, filter 650ms ${TRANSITION}, ` +
      `opacity 650ms ${TRANSITION}, left 650ms ${TRANSITION}, box-shadow 650ms ${TRANSITION}`,
    willChange: 'transform, filter, opacity',
  }

  switch (role) {
    case 'center':
      return {
        ...base,
        left: '50%',
        bottom: isMobile ? '22%' : 0,
        height: isMobile ? '58%' : '88%',
        transform: `translateX(-50%) scale(${isMobile ? 1.15 : 1.4})`,
        filter: 'blur(0px)',
        opacity: 1,
        boxShadow: '0 30px 60px rgba(0, 0, 0, 0.4)',
        zIndex: 20,
      }
    case 'left':
      return {
        ...base,
        left: isMobile ? '20%' : '30%',
        bottom: isMobile ? '32%' : '12%',
        height: isMobile ? '16%' : '28%',
        transform: 'translateX(-50%) scale(1)',
        filter: 'blur(1px)',
        opacity: 0.85,
        boxShadow: '0 12px 30px rgba(0, 0, 0, 0.3)',
        zIndex: 10,
      }
    case 'right':
      return {
        ...base,
        left: isMobile ? '80%' : '70%',
        bottom: isMobile ? '32%' : '12%',
        height: isMobile ? '16%' : '28%',
        transform: 'translateX(-50%) scale(1)',
        filter: 'blur(1px)',
        opacity: 0.85,
        boxShadow: '0 12px 30px rgba(0, 0, 0, 0.3)',
        zIndex: 10,
      }
    case 'back':
      return {
        ...base,
        left: '50%',
        bottom: isMobile ? '32%' : '12%',
        height: isMobile ? '13%' : '22%',
        transform: 'translateX(-50%) scale(1)',
        filter: 'blur(3px)',
        opacity: 1,
        boxShadow: '0 8px 20px rgba(0, 0, 0, 0.25)',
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
    MENU.forEach((item) => {
      const img = new Image()
      img.src = item.src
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

  const activeItem = MENU[activeIndex]
  const orderText = encodeURIComponent(
    `Hi Mountain Burger! I'd like to order the ${activeItem.name} (${activeItem.price} AED).`,
  )

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: YELLOW, fontFamily: "'Poppins', sans-serif" }}
    >
      <div className="relative w-full" style={{ height: '100vh', overflow: 'hidden' }}>
        <div
          className="absolute pointer-events-none"
          style={{ top: -90, left: -90, width: 240, height: 240, borderRadius: '50%', background: '#000', opacity: 0.05 }}
        />
        <div
          className="absolute pointer-events-none"
          style={{ bottom: -110, right: -110, width: 280, height: 280, borderRadius: '50%', background: '#000', opacity: 0.05 }}
        />

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            zIndex: 50,
            opacity: 0.3,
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
            fontFamily: "'Poppins', sans-serif",
            fontSize: 'clamp(80px, 24vw, 340px)',
            fontWeight: 900,
            color: INK,
            opacity: 0.08,
            lineHeight: 1,
            textTransform: 'uppercase',
            letterSpacing: '-0.02em',
            whiteSpace: 'nowrap',
          }}
        >
          {activeItem.protein}
        </div>

        <div
          className="absolute top-6 left-4 sm:left-8 flex flex-col items-start"
          style={{ zIndex: 60 }}
        >
          <img src={logo} alt="Mountain Burger" draggable={false} className="h-12 sm:h-16 w-auto" />
          <span
            className="mt-1 text-[10px] sm:text-xs font-bold uppercase"
            style={{ color: INK, opacity: 0.75, letterSpacing: '0.14em' }}
          >
            Burgers · Crispies · & More
          </span>
        </div>

        <div className="absolute inset-0" style={{ zIndex: 3 }}>
          {MENU.map((item, index) => {
            const role = getRole(index, activeIndex)
            return (
              <div key={item.src} style={getItemStyle(role, isMobile)}>
                <img
                  src={item.src}
                  alt={item.name}
                  draggable={false}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center',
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
          <div className="flex flex-wrap items-center gap-2 mb-2 sm:mb-3">
            <p
              className="text-base sm:text-[22px] font-bold uppercase tracking-widest"
              style={{ color: INK, opacity: 0.95, letterSpacing: '0.02em' }}
            >
              {activeItem.name}
            </p>
            <span
              className="text-xs sm:text-sm font-extrabold rounded-full px-2.5 py-1"
              style={{ backgroundColor: INK, color: YELLOW }}
            >
              {activeItem.price} AED
            </span>
          </div>
          <p
            className="hidden sm:block text-xs sm:text-sm mb-4 sm:mb-5"
            style={{ color: INK, opacity: 0.75, lineHeight: 1.6 }}
          >
            {activeItem.description}
          </p>
          <div className="flex items-center gap-3">
            <NavButton onClick={() => navigate('prev')} icon="left" />
            <NavButton onClick={() => navigate('next')} icon="right" />
          </div>
        </div>

        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${orderText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-6 right-4 sm:bottom-20 sm:right-10 flex items-center group"
          style={{
            zIndex: 60,
            fontFamily: "'Poppins', sans-serif",
            fontSize: 'clamp(20px, 4vw, 48px)',
            fontWeight: 800,
            color: INK,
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
        backgroundColor: hovered ? 'rgba(17, 17, 17, 0.1)' : 'transparent',
        border: `2px solid ${INK}`,
        color: INK,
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
