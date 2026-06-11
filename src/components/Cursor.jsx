import { useEffect, useRef } from 'react'

export default function Cursor() {
  const cursorRef = useRef(null)
  const followerRef = useRef(null)
  const pos = useRef({ fx: 0, fy: 0, mx: 0, my: 0 })

  useEffect(() => {
    const onMove = (e) => {
      pos.current.mx = e.clientX
      pos.current.my = e.clientY
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + 'px'
        cursorRef.current.style.top = e.clientY + 'px'
      }
    }

    const animate = () => {
      const { mx, my } = pos.current
      pos.current.fx += (mx - pos.current.fx) * 0.12
      pos.current.fy += (my - pos.current.fy) * 0.12
      if (followerRef.current) {
        followerRef.current.style.left = pos.current.fx + 'px'
        followerRef.current.style.top = pos.current.fy + 'px'
      }
      requestAnimationFrame(animate)
    }

    const onEnter = () => {
      cursorRef.current?.classList.add('cursor-grow')
      followerRef.current?.classList.add('cursor-follower-shrink')
    }
    const onLeave = () => {
      cursorRef.current?.classList.remove('cursor-grow')
      followerRef.current?.classList.remove('cursor-follower-shrink')
    }

    document.addEventListener('mousemove', onMove)
    document.querySelectorAll('a, button, .hoverable').forEach(el => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    const raf = requestAnimationFrame(animate)
    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div className="cursor" ref={cursorRef} />
      <div className="cursor-follower" ref={followerRef} />
    </>
  )
}
