import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Cursor from './Components/Cursor'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import About from './Components/About'
import Skills from './Components/Skills'
import Projects from './Components/Projects'
import Achievements from './Components/Achievements'
import Experience from './Components/Experience'
import Contact from './Components/Contact'
import { profile } from './data'

gsap.registerPlugin(ScrollTrigger)

const App = () => {
  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    // Skipped entirely for visitors who prefer reduced motion.
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-intro]', { opacity: 0, y: 28, duration: 0.8, stagger: 0.09, ease: 'power3.out' })
      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        gsap.from(element, {
          opacity: 0,
          y: 36,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'opacity,transform',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        })
      })
    })
    return () => media.revert()
  }, [])

  return (
    <>
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Achievements />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <footer className="footer container">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Built with React and GSAP</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  )
}

export default App
