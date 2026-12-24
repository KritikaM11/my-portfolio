import { useEffect, useRef } from 'react'

const palettes = {
  dark: ['#ffffff', '#ffffff', '#ff9dbd', '#a9b6ff', '#ffc078'],
  light: ['#764ba2', '#e1306c', '#667eea', '#f77737'],
}

const createStars = (count) => Array.from({ length: count }, () => {
  const depth = Math.random() // 0 is far away, 1 is close
  return {
    x: Math.random(),
    y: Math.random(),
    depth,
    size: 0.6 + depth * 1.5,
    phase: Math.random() * Math.PI * 2,
    color: Math.floor(Math.random() * 20),
  }
})

const Stars = () => {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const context = canvas.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pointer = { x: 0, y: 0 }
    const shift = { x: 0, y: 0 }
    let stars = []
    let width = 0
    let height = 0
    let frame = 0
    let visible = true

    const draw = (time) => {
      const theme = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
      const colors = palettes[theme]
      shift.x += (pointer.x - shift.x) * 0.04
      shift.y += (pointer.y - shift.y) * 0.04
      context.clearRect(0, 0, width, height)
      stars.forEach((star) => {
        const speed = 3 + star.depth * 9 // pixels per second
        const x = star.x * width + shift.x * star.depth * 26
        const y = (((star.y * height - (time / 1000) * speed) % height) + height) % height + shift.y * star.depth * 26
        const twinkle = 0.65 + 0.35 * Math.sin(time / 900 + star.phase)
        context.globalAlpha = (0.25 + star.depth * 0.6) * twinkle * (theme === 'light' ? 0.6 : 1)
        context.fillStyle = colors[star.color % colors.length]
        context.beginPath()
        context.arc(x, y, star.size, 0, Math.PI * 2)
        context.fill()
      })
    }

    const loop = (time) => {
      draw(time)
      frame = requestAnimationFrame(loop)
    }

    const restart = () => {
      cancelAnimationFrame(frame)
      if (still.matches) draw(0)
      else if (visible) frame = requestAnimationFrame(loop)
    }

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      const count = Math.min(170, Math.round((canvas.clientWidth * canvas.clientHeight) / 7000))
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      if (stars.length !== count) stars = createStars(count)
      restart()
    })

    const viewport = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      restart()
    })

    // A still star field has no loop to pick up a theme change, so redraw it.
    const theme = new MutationObserver(restart)

    const onPointer = (event) => {
      pointer.x = 0.5 - event.clientX / window.innerWidth
      pointer.y = 0.5 - event.clientY / window.innerHeight
    }

    resize.observe(canvas)
    viewport.observe(canvas)
    theme.observe(document.documentElement, { attributeFilter: ['data-theme'] })
    still.addEventListener('change', restart)
    window.addEventListener('pointermove', onPointer, { passive: true })

    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      viewport.disconnect()
      theme.disconnect()
      still.removeEventListener('change', restart)
      window.removeEventListener('pointermove', onPointer)
    }
  }, [])

  return <canvas ref={ref} className="stars" aria-hidden="true" />
}

export default Stars
