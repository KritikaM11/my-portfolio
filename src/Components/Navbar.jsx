import { useEffect, useState } from 'react'
import { navLinks, profile } from '../data'
import { ExternalLink, Icon } from './ui'

// index.html sets the starting theme before first paint.
const startTheme = () => document.documentElement.dataset.theme

const Navbar = () => {
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState(startTheme)
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)

  const switchTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try { localStorage.setItem('chosen-theme', next) } catch { /* storage blocked */ }
    setTheme(next)
  }

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
      const line = window.innerHeight * 0.4
      const current = navLinks.filter(({ id }) => document.getElementById(id)?.getBoundingClientRect().top < line).pop()
      setActive(current?.id || '')
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled || open ? 'nav-solid' : ''}`}>
      <nav className="container nav-inner">
        <a href="#top" className="logo" onClick={() => setOpen(false)}>Kritika <span>Mittal</span></a>

        <ul id="menu" className={`nav-links ${open ? 'open' : ''}`}>
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>{label}</a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button className="icon-btn" aria-label="Switch colour theme" onClick={switchTheme}>
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
          <ExternalLink className="btn btn-small nav-resume" href={profile.resume}>Resume</ExternalLink>
          <button className="icon-btn menu-btn" aria-label="Menu" aria-expanded={open} aria-controls="menu"
            onClick={() => setOpen(!open)}>
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
