import { useState } from 'react'
import { motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'

export default function Contact() {
  const [ref, visible] = useReveal()
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setForm({ name: '', email: '', subject: '', message: '' })
    }, 3000)
  }

  const fadeUp = (delay) => ({
    initial: { opacity: 0, y: 30 },
    animate: visible ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.7, delay },
  })

  const inputStyle = {
    background: 'rgba(255,239,179,0.04)',
    border: '1px solid rgba(255,239,179,0.12)',
    borderRadius: 8,
    padding: '14px 16px',
    color: 'var(--cream)',
    fontFamily: "'DM Sans', sans-serif",
    fontSize: '0.95rem',
    outline: 'none',
    width: '100%',
    transition: 'border-color 0.3s',
  }

  return (
    <section id="contact" style={{ background: 'var(--dark)', textAlign: 'center' }}>
      <motion.div ref={ref} {...fadeUp(0)}>
        <div className="section-label" style={{ justifyContent: 'center' }}>Let's talk</div>
        <h2 className="section-title">Get In Touch</h2>
      </motion.div>

      <div style={{ maxWidth: 600, margin: '3rem auto 0' }}>
        <motion.p {...fadeUp(0.1)} style={{ opacity: 0.65, fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '2.5rem' }}>
          Have a project in mind or want to collaborate? I'm always open to interesting work and conversations. Drop me a message.
        </motion.p>

        <motion.a
          {...fadeUp(0.2)}
          href="mailto:hello@muhammadanas.dev"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(1.4rem, 3vw, 2.2rem)',
            color: 'var(--cream3)',
            textDecoration: 'none',
            display: 'inline-block',
            marginBottom: '3rem',
            position: 'relative',
          }}
        >
          hello@muhammadanas.dev
        </motion.a>

        <motion.div {...fadeUp(0.25)} style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginBottom: '3rem' }}>
          {[
            { label: 'LI', title: 'LinkedIn', href: '#' },
            { label: 'GH', title: 'GitHub', href: '#' },
          ].map(s => (
            <a key={s.label} href={s.href} title={s.title} style={{
              width: 46, height: 46,
              border: '1px solid rgba(255,239,179,0.2)',
              borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--cream)', textDecoration: 'none', fontSize: '0.9rem',
              transition: 'all 0.3s ease',
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--cream3)'; e.currentTarget.style.color = 'var(--cream3)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,239,179,0.2)'; e.currentTarget.style.color = 'var(--cream)'; e.currentTarget.style.transform = '' }}
            >{s.label}</a>
          ))}
        </motion.div>

        {/* Contact Form */}
        <motion.form {...fadeUp(0.3)} onSubmit={handleSubmit} style={{ display: 'grid', gap: '1.2rem', textAlign: 'left' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem' }}>
            {[
              { label: 'Name', type: 'text', key: 'name', placeholder: 'Your name' },
              { label: 'Email', type: 'email', key: 'email', placeholder: 'your@email.com' },
            ].map(f => (
              <div key={f.key} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <label style={{ fontSize: '0.78rem', letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.55 }}>{f.label}</label>
                <input
                  type={f.type}
                  placeholder={f.placeholder}
                  value={form[f.key]}
                  onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                  required
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = 'rgba(255,232,122,0.4)'}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,239,179,0.12)'}
                />
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ fontSize: '0.78rem', letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.55 }}>Subject</label>
            <input
              type="text"
              placeholder="What's this about?"
              value={form.subject}
              onChange={e => setForm(p => ({ ...p, subject: e.target.value }))}
              style={inputStyle}
              onFocus={e => e.target.style.borderColor = 'rgba(255,232,122,0.4)'}
              onBlur={e => e.target.style.borderColor = 'rgba(255,239,179,0.12)'}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ fontSize: '0.78rem', letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.55 }}>Message</label>
            <textarea
              placeholder="Tell me about your project..."
              value={form.message}
              onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
              rows={5}
              style={{ ...inputStyle, resize: 'vertical' }}
              onFocus={e => e.target.style.borderColor = 'rgba(255,232,122,0.4)'}
              onBlur={e => e.target.style.borderColor = 'rgba(255,239,179,0.12)'}
            />
          </div>

          <button
            type="submit"
            style={{
              justifyContent: 'center',
              background: submitted ? 'rgba(255,232,122,0.15)' : 'var(--cream3)',
              color: submitted ? 'var(--cream3)' : 'var(--dark)',
              border: submitted ? '1px solid rgba(255,232,122,0.3)' : 'none',
              padding: '14px 30px',
              borderRadius: 6,
              fontSize: '0.9rem', fontWeight: 500,
              cursor: 'pointer',
              fontFamily: "'DM Sans', sans-serif",
              transition: 'all 0.3s ease',
              display: 'flex', alignItems: 'center', gap: 8,
              width: '100%',
            }}
          >
            {submitted ? 'Message Sent ✓' : 'Send Message →'}
          </button>
        </motion.form>
      </div>
    </section>
  )
}
