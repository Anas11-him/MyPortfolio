import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = ['Home', 'About', 'Skills', 'Projects', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (section) => {
    document.getElementById(section.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
    document.body.style.overflow = ''
  }

  const toggleMenu = () => {
    setOpen(p => {
      document.body.style.overflow = !p ? 'hidden' : ''
      return !p
    })
  }

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0,
        zIndex: 1000,
        padding: '0 5vw',
        height: 70,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        transition: 'background 0.4s, box-shadow 0.4s, backdrop-filter 0.4s',
        background: scrolled ? 'rgba(1,32,28,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(18px)' : 'none',
        boxShadow: scrolled ? '0 2px 40px rgba(0,0,0,0.3)' : 'none',
      }}>
        <a href="#home" style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '1.5rem', fontWeight: 900,
          color: 'var(--cream)',
          letterSpacing: '-1px',
          textDecoration: 'none',
        }}>
          Dev<span style={{ color: 'var(--cream3)' }}>.</span>
        </a>

        {/* Desktop Links */}
        <ul style={{ display: 'flex', gap: '2.5rem', listStyle: 'none' }} className="desktop-nav">
          {links.map(link => (
            <li key={link}>
              <NavLink label={link} onClick={() => handleNav(link)} />
            </li>
          ))}
        </ul>

        {/* Hamburger */}
        <button
          onClick={toggleMenu}
          style={{
            display: 'none',
            flexDirection: 'column', gap: 5,
            background: 'none', border: 'none',
            cursor: 'pointer', padding: 5,
          }}
          className="hamburger-btn"
          aria-label="menu"
        >
          {[0, 1, 2].map(i => (
            <span key={i} style={{
              display: 'block', width: 26, height: 2,
              background: 'var(--cream)',
              transition: 'all 0.3s ease',
              transformOrigin: 'center',
              transform: open
                ? i === 0 ? 'rotate(45deg) translate(5px,5px)'
                : i === 1 ? 'scaleX(0)'
                : 'rotate(-45deg) translate(5px,-5px)'
                : 'none',
              opacity: open && i === 1 ? 0 : 1,
            }} />
          ))}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.4, ease: [0.77, 0, 0.18, 1] }}
            style={{
              position: 'fixed', inset: 0,
              background: 'var(--dark2)',
              zIndex: 999,
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              gap: '2.5rem',
            }}
          >
            {links.map((link, i) => (
              <motion.button
                key={link}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
                onClick={() => handleNav(link)}
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '2.5rem',
                  color: 'var(--cream)',
                  background: 'none', border: 'none',
                  cursor: 'pointer',
                }}
              >
                {link}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
      `}</style>
    </>
  )
}

function NavLink({ label, onClick }) {
  const [hovered, setHovered] = useState(false)
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        color: hovered ? 'var(--cream3)' : 'var(--cream)',
        background: 'none', border: 'none',
        fontSize: '0.9rem', fontWeight: 500,
        letterSpacing: '0.04em',
        opacity: hovered ? 1 : 0.75,
        cursor: 'pointer',
        fontFamily: "'DM Sans', sans-serif",
        transition: 'opacity 0.2s, color 0.2s',
        position: 'relative',
        padding: '4px 0',
      }}
    >
      {label}
      <span style={{
        position: 'absolute', bottom: 0, left: 0,
        width: hovered ? '100%' : '0%',
        height: 1.5,
        background: 'var(--cream3)',
        transition: 'width 0.3s ease',
        display: 'block',
      }} />
    </button>
  )
}
