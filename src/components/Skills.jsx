import { useState } from 'react'
import { motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'

const skills = [
  {
    icon: '⚡',
    name: 'Frontend Development',
    desc: 'Building responsive, pixel-perfect interfaces that users love to interact with.',
    tags: ['React', 'Next.js', 'TypeScript', 'Tailwind'],
  },
  {
    icon: '🛠',
    name: 'Backend Development',
    desc: 'Scalable APIs, clean architecture, and robust server-side logic.',
    tags: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL'],
  },
  {
    icon: '🎨',
    name: 'UI/UX Design',
    desc: 'Designing intuitive, aesthetically refined experiences from wireframe to pixel.',
    tags: ['Figma', 'Framer', 'Design Systems'],
  },
  {
    icon: '📱',
    name: 'Mobile Development',
    desc: 'Cross-platform mobile apps with smooth native-feeling interactions.',
    tags: ['React Native', 'Expo', 'Flutter', 'Android'],
  },
]

function SkillCard({ icon, name, desc, tags, delay }) {
  const [hovered, setHovered] = useState(false)
  const [ref, visible] = useReveal()

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? 'rgba(255,239,179,0.05)' : 'rgba(255,239,179,0.03)',
        border: `1px solid ${hovered ? 'rgba(255,232,122,0.22)' : 'rgba(255,239,179,0.08)'}`,
        borderRadius: 14,
        padding: '2rem',
        transition: 'border-color 0.3s, background 0.3s, transform 0.3s',
        transform: hovered ? 'translateY(-5px)' : 'none',
        position: 'relative', overflow: 'hidden',
        cursor: 'default',
      }}
    >
      {/* Top accent line */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0,
        height: 2,
        background: 'linear-gradient(to right, var(--cream3), transparent)',
        opacity: hovered ? 1 : 0,
        transition: 'opacity 0.3s',
      }} />

      <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{icon}</div>
      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>{name}</div>
      <p style={{ fontSize: '0.85rem', opacity: 0.55, lineHeight: 1.7, marginBottom: '1.2rem' }}>{desc}</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {tags.map(t => <span key={t} className="skill-tag">{t}</span>)}
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const [ref, visible] = useReveal()

  return (
    <section id="skills">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={visible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        style={{ textAlign: 'center' }}
      >
        <div className="section-label" style={{ justifyContent: 'center' }}>What I do</div>
        <h2 className="section-title">My Skills</h2>
      </motion.div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '1.5rem',
        marginTop: '3rem',
      }}>
        {skills.map((s, i) => (
          <SkillCard key={s.name} {...s} delay={i * 0.1} />
        ))}
      </div>
    </section>
  )
}
