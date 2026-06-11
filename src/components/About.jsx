import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'

const stats = [
  { num: 2, label: 'Years Experience', suffix: '' },
  { num: 10, label: 'Projects Done', suffix: '' },
  { num: 6, label: 'Happy Clients', suffix: '' },
  { num: 5, label: 'Average Rating', suffix: '★' },
]

function useCounter(target, active) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!active) return
    let start = 0
    const step = target / 40
    const timer = setInterval(() => {
      start = Math.min(start + step, target)
      setCount(Math.round(start))
      if (start >= target) clearInterval(timer)
    }, 30)
    return () => clearInterval(timer)
  }, [active, target])
  return count
}

function StatCard({ num, label, suffix, active }) {
  const count = useCounter(num, active)
  return (
    <div style={{
      background: 'rgba(255,239,179,0.05)',
      border: '1px solid rgba(255,239,179,0.1)',
      borderRadius: 10, padding: '1.5rem',
      transition: 'border-color 0.3s, transform 0.3s',
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.borderColor = 'rgba(255,232,122,0.35)' }}
      onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.borderColor = 'rgba(255,239,179,0.1)' }}
    >
      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.4rem', fontWeight: 900, color: 'var(--cream3)', lineHeight: 1 }}>
        {count}{suffix}
      </div>
      <div style={{ fontSize: '0.82rem', opacity: 0.55, marginTop: 4 }}>{label}</div>
    </div>
  )
}

export default function About() {
  const [ref, visible] = useReveal()
  const [statsRef, statsVisible] = useReveal(0.3)

  return (
    <section id="about" style={{ background: 'var(--dark2)' }}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={visible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <div className="section-label">Who I am</div>
        <h2 className="section-title">About Me</h2>
      </motion.div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '5rem',
        alignItems: 'center',
        marginTop: '3rem',
      }}>
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={visible ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <p style={{ opacity: 0.75, lineHeight: 1.9, fontSize: '1.05rem', marginBottom: '1.2rem' }}>
            I'm a passionate full-stack developer with a sharp eye for design and a deep love for building things that actually work — and look great doing it.
          </p>
          <p style={{ opacity: 0.75, lineHeight: 1.9, fontSize: '1.05rem', marginBottom: '1.2rem' }}>
            I specialize in modern web technologies, crafting fast, accessible, and visually compelling digital experiences. Whether it's a complex web app or a polished landing page, I bring both technical precision and creative thinking to every project.
          </p>
          <p style={{ opacity: 0.75, lineHeight: 1.9, fontSize: '1.05rem' }}>
            When I'm not coding, you'll find me exploring design systems, contributing to open source, or obsessing over typography.
          </p>

          <div ref={statsRef} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '2.5rem' }}>
            {stats.map(s => (
              <StatCard key={s.label} {...s} active={statsVisible} />
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={visible ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.25 }}
          style={{ position: 'relative', maxWidth: 400 }}
        >
          <div style={{
            width: '100%', paddingBottom: '100%', position: 'relative',
            background: 'var(--dark3)',
            borderRadius: 16,
            border: '1px solid rgba(255,239,179,0.07)',
            overflow: 'hidden',
          }}>
            <span style={{
              position: 'absolute', inset: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: "'Playfair Display', serif",
              fontSize: '8rem', fontWeight: 900,
              color: 'rgba(255,239,179,0.08)',
            }}>JS</span>
          </div>
          <div style={{
            position: 'absolute',
            width: 80, height: 80,
            border: '1.5px solid var(--cream3)',
            borderRadius: 8,
            bottom: -20, right: -20,
            opacity: 0.2,
            animation: 'rotateSlow 12s linear infinite',
          }} />
        </motion.div>
      </div>

      <style>{`
        @keyframes rotateSlow { to { transform: rotate(360deg); } }
      `}</style>
    </section>
  )
}
