import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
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
      // Eased wheel scrolling. Touch screens keep their native momentum.
      const lenis = new Lenis({ anchors: true, lerp: 0.09 })
      const raf = (time) => lenis.raf(time * 1000)
      lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(raf)

      // Loading screen, then the hero builds itself. Runs on every page load.
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.loader-name span', { opacity: 0, y: 18, duration: 0.4, stagger: 0.035 })
        .from('.loader-line', { scaleX: 0, duration: 0.7, ease: 'power2.inOut' }, 0.2)
        .to('.loader', { yPercent: -100, duration: 0.7, ease: 'power4.inOut' }, '+=0.2')
        .set('.loader', { display: 'none' })
        .from('[data-word]', { yPercent: 110, duration: 0.9, stagger: 0.12, ease: 'power4.out' }, '-=0.35')
        .from('[data-intro]', { opacity: 0, y: 28, duration: 0.7, stagger: 0.09 }, '-=0.6')

      const reveal = (targets, trigger, from) => gsap.from(targets, {
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'opacity,transform',
        scrollTrigger: { trigger, start: 'top 88%', once: true },
        ...from,
      })

      gsap.utils.toArray('.heading').forEach((heading) => reveal(heading.children, heading, { y: 44 }))
      gsap.utils.toArray('[data-reveal]:not(.heading)').forEach((element) => reveal(element, element, { y: 56, scale: 0.97 }))
      gsap.utils.toArray('.focus, .timeline, .certs, .contact-links').forEach((list) => reveal(list.children, list, { x: -32 }))

      gsap.to('.progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } })

      return () => {
        gsap.ticker.remove(raf)
        lenis.destroy()
      }
    })
    return () => media.revert()
  }, [])

  return (
    <>
      <div className="loader" aria-hidden="true">
        <p className="loader-name">{[...profile.name].map((letter, index) => <span key={index}>{letter}</span>)}</p>
        <i className="loader-line" />
      </div>
      <i className="progress" aria-hidden="true" />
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
