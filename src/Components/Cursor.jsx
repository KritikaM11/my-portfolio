import { useEffect, useRef } from 'react'

// Dot plus soft trailing glow, carried over from my Golfy project.
const Cursor = () => {
  const dot = useRef(null)
  const glow = useRef(null)

  useEffect(() => {
    const onMove = ({ clientX, clientY, target }) => {
      const position = `${clientX}px ${clientY}px`
      dot.current.style.translate = position
      glow.current.style.translate = position
      dot.current.classList.add('visible')
      glow.current.classList.add('visible')
      dot.current.classList.toggle('hovering', Boolean(target.closest?.('a, button')))
    }
    const onLeave = () => {
      dot.current.classList.remove('visible')
      glow.current.classList.remove('visible')
    }
    document.addEventListener('mousemove', onMove)
    document.documentElement.addEventListener('mouseleave', onLeave)
    return () => {
      document.removeEventListener('mousemove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <div aria-hidden="true">
      <div className="cursor-glow" ref={glow} />
      <div className="cursor-dot" ref={dot} />
    </div>
  )
}

export default Cursor
