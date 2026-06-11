import { useState } from 'react'
import { motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'

const projects = [
  {
    num: '01',
    title: 'E-Commerce Platform',
    desc: 'A full-stack shopping experience with real-time inventory, payment integration, and a sleek dashboard.',
    tags: ['React', 'Node.js', 'MongoDB'],
    demo: '#',
    github: '#',
  },
  {
    num: '02',
    title: 'SaaS Dashboard',
    desc: 'Analytics platform with live charts, user management, and a fully responsive admin interface.',
    tags: ['Next.js', 'Prisma', 'PostgreSQL'],
    demo: '#',
    github: '#',
  },
  {
    num: '03',
    title: 'Mobile Fitness App',
    desc: 'Cross-platform fitness tracker with workout logging, progress charts, and social sharing.',
    tags: ['React Native', 'Expo', 'Firebase'],
    demo: '#',
    github: '#',
  },
]

function ProjectCard({ num, title, desc, tags, demo, github, delay }) {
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
        background: 'var(--dark3)',
        border: `1px solid ${hovered ? 'rgba(255,232,122,0.2)' : 'rgba(255,239,179,0.07)'}`,
        borderRadius: 16,
        overflow: 'hidden',
        transition: 'transform 0.35s ease, box-shadow 0.35s ease, border-color 0.3s',
        transform: hovered ? 'translateY(-8px)' : 'none',
        boxShadow: hovered ? '0 30px 60px rgba(0,0,0,0.35)' : 'none',
        cursor: 'default',
      }}
    >
      {/* Image placeholder */}
      <div style={{
        height: 200,
        background: 'var(--dark)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(135deg, rgba(1,82,74,0.6) 0%, transparent 60%)',
        }} />
        <span style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '4rem', fontWeight: 900,
          color: 'rgba(255,239,179,0.12)',
          position: 'relative', zIndex: 1,
        }}>{num}</span>
        <span style={{
          position: 'absolute', top: '1rem', left: '1.2rem',
          fontSize: '0.72rem', letterSpacing: '0.1em',
          color: 'var(--cream3)', opacity: 0.6,
        }}>Project {num}</span>
      </div>

      <div style={{ padding: '1.8rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: '0.8rem' }}>
          {tags.map(t => <span key={t} className="skill-tag">{t}</span>)}
        </div>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.5rem' }}>
          {title}
        </div>
        <p style={{ fontSize: '0.88rem', opacity: 0.6, lineHeight: 1.7, marginBottom: '1.3rem' }}>{desc}</p>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <a href={demo} style={{ fontSize: '0.8rem', color: 'var(--cream3)', textDecoration: 'none', fontWeight: 500, opacity: 0.7, transition: 'opacity 0.2s' }}
            onMouseEnter={e => e.target.style.opacity = 1}
            onMouseLeave={e => e.target.style.opacity = 0.7}
          >Live Demo ↗</a>
          <a href={github} style={{ fontSize: '0.8rem', color: 'var(--cream3)', textDecoration: 'none', fontWeight: 500, opacity: 0.7, transition: 'opacity 0.2s' }}
            onMouseEnter={e => e.target.style.opacity = 1}
            onMouseLeave={e => e.target.style.opacity = 0.7}
          >GitHub →</a>
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const [ref, visible] = useReveal()

  return (
    <section id="projects" style={{ background: 'var(--dark2)' }}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={visible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        style={{ textAlign: 'center' }}
      >
        <div className="section-label" style={{ justifyContent: 'center' }}>What I've built</div>
        <h2 className="section-title">Featured Projects</h2>
      </motion.div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        maxWidth: '1100px',
        margin: '3rem auto 0',
        gap: '2rem',
        marginTop: '3rem',
      }}>
        {projects.map((p, i) => (
          <ProjectCard key={p.num} {...p} delay={i * 0.12} />
        ))}
      </div>
    </section>
  )
}
