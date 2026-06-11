import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const phrases = ['Full Stack Developer', 'UI/UX Enthusiast', 'React Developer', 'Creative Coder']

function useTyped() {
  const [text, setText] = useState('')
  useEffect(() => {
    let pi = 0, ci = 0, del = false, timer
    const tick = () => {
      const cur = phrases[pi]
      setText(del ? cur.slice(0, ci--) : cur.slice(0, ci++))
      let speed = del ? 50 : 110
      if (!del && ci > cur.length) { speed = 1800; del = true }
      else if (del && ci < 0) { del = false; pi = (pi + 1) % phrases.length; ci = 0; speed = 300 }
      timer = setTimeout(tick, speed)
    }
    tick()
    return () => clearTimeout(timer)
  }, [])
  return text
}

export default function Hero() {
  const typed = useTyped()
  const [blink, setBlink] = useState(true)
  const [zoomed, setZoomed] = useState(false)

  useEffect(() => {
    const t = setInterval(() => setBlink(b => !b), 530)
    return () => clearInterval(t)
  }, [])

  const fadeUp = (delay) => ({
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay },
  })

  return (
    <section id="home" style={{
      minHeight: '100vh',
      display: 'flex', alignItems: 'center',
      padding: '0 5vw',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* BG Radial */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 60% 60% at 70% 50%, rgba(1,82,74,0.55) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Noise */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.04,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        pointerEvents: 'none',
      }} />

      {/* Profile Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: zoomed ? 1.18 : 1 }}
        whileHover={{ scale: zoomed ? 1.22 : 1.08 }}
        transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
        className="hero-portrait"
        onClick={() => setZoomed(z => !z)}
        style={{
          position: 'absolute',
          right: '2vw', top: '50%',
          top: '25%',
          transform: 'translateY(-50%)',
          width: 'min(470px)', height: 'min(470px)',
          borderRadius: '50%',
          background: '#ffffff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          overflow: 'hidden',
          boxShadow: '0 0 80px rgba(255,232,122,0.12), 0 0 0 3px rgba(255,232,122,0.1)',
          cursor: 'pointer',
        }}
      >
        <img
          src="/pant_coat_portrait.png"
          alt="Muhammad Anas"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 15%',
          }}
          onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }}
        />
        <span style={{
          display: 'none',
          fontFamily: "'Playfair Display', serif",
          fontSize: 'min(8rem, 12vw)',
          fontWeight: 900,
          color: 'rgba(255,239,179,0.15)',
          alignItems: 'center', justifyContent: 'center',
          width: '100%', height: '100%',
        }}>MA</span>
      </motion.div>

      {/* Content */}
      <div style={{ maxWidth: '55%', position: 'relative', zIndex: 1 }} className="hero-content-box">
        <motion.div {...fadeUp(0.4)}>
          <span style={{
            display: 'inline-block',
            border: '1px solid rgba(255,239,179,0.3)',
            color: 'var(--cream3)',
            fontSize: '0.78rem', letterSpacing: '0.12em',
            textTransform: 'uppercase',
            padding: '6px 14px', borderRadius: 100,
            marginBottom: '1.5rem',
          }}>Available for work</span>
        </motion.div>

        <motion.h1
          {...fadeUp(0.5)}
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(3rem, 7vw, 6rem)',
            fontWeight: 900, lineHeight: 1.05,
            letterSpacing: '-2px', marginBottom: '1rem',
          }}
        >
          Hi, I'm <span style={{ color: 'var(--cream3)' }}>Muhammad<br />Anas</span>
        </motion.h1>

        <motion.p {...fadeUp(0.65)} style={{ fontSize: 'clamp(1rem, 2vw, 1.3rem)', fontWeight: 300, opacity: 0.7, marginBottom: '2rem' }}>
          {typed}<span style={{ color: 'var(--cream3)', opacity: blink ? 1 : 0, transition: 'opacity 0.1s' }}>|</span>
        </motion.p>

        <motion.div {...fadeUp(0.8)} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <a href="#projects" className="btn btn-primary">View My Work →</a>
          <a href="#contact" className="btn btn-outline">Get In Touch</a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        style={{
          position: 'absolute', bottom: '2.5rem', left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
        }}
      >
        <span style={{ fontSize: '0.72rem', letterSpacing: '0.15em', textTransform: 'uppercase', opacity: 0.4 }}>Scroll</span>
        <div style={{
          width: 1, height: 50,
          background: 'linear-gradient(to bottom, rgba(255,239,179,0.5), transparent)',
          animation: 'scrollLine 2s ease-in-out infinite',
        }} />
      </motion.div>

      <style>{`
        @keyframes scrollLine {
          0% { transform: scaleY(0); transform-origin: top; }
          50% { transform: scaleY(1); transform-origin: top; }
          51% { transform: scaleY(1); transform-origin: bottom; }
          100% { transform: scaleY(0); transform-origin: bottom; }
        }
        @media (max-width: 768px) {
          .hero-portrait { display: none !important; }
          .hero-content-box { max-width: 100% !important; }
        }
      `}</style>
    </section>
  )
}