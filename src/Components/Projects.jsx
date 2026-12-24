import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects } from '../data'
import { ExternalLink, Icon, SectionHeading } from './ui'
import { spotlight } from './spotlight'

gsap.registerPlugin(ScrollTrigger)

const Projects = () => {
  const stack = useRef(null)

  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    // CSS makes the cards sticky under the same condition as this query.
    media.add('(min-width: 1040px) and (min-height: 630px) and (prefers-reduced-motion: no-preference)', () => {
      const items = [...stack.current.children]
      items.slice(0, -1).forEach((item, index) => {
        gsap.to(item.firstElementChild, {
          scale: 1 - (items.length - 1 - index) * 0.035,
          ease: 'none',
          scrollTrigger: { trigger: items[index + 1], start: 'top bottom', end: 'top 100px', scrub: true },
        })
      })
    })
    return () => media.revert()
  }, [])

  return (
  <section id="projects" className="section">
    <div className="container">
      <SectionHeading eyebrow="Projects" title="Selected work" text="Every project here is live. Try it or read the code." />

      <div className="stack" ref={stack}>
      {projects.map(({ name, kind, image, summary, points, stack: tech, live, code }, index) => (
        <div key={name} className="stack-item" style={{ '--i': index, '--left': projects.length - 1 - index }}>
        <article className="card feature" onPointerMove={spotlight}>
          <ExternalLink className="shot" href={live} tabIndex={-1}>
            <span className="shot-bar" aria-hidden="true"><i /><i /><i /></span>
            <img src={image} alt={`${name} screenshot`} width="1400" height="665" loading="lazy" />
          </ExternalLink>
          <div className="feature-text">
            <span className="eyebrow">{kind}</span>
            <h3>{name}</h3>
            <p>{summary}</p>
            <ul className="points">{points.map((point) => <li key={point}>{point}</li>)}</ul>
            <ul className="tags">{tech.map((item) => <li key={item}>{item}</li>)}</ul>
            <div className="project-links">
              <ExternalLink className="btn btn-small" href={live} aria-label={`${name} live demo`}>Live demo <Icon name="arrow" size={15} /></ExternalLink>
              <ExternalLink className="btn btn-small btn-ghost" href={code} aria-label={`${name} source code`}><Icon name="github" size={16} /> Code</ExternalLink>
            </div>
          </div>
        </article>
        </div>
      ))}
      </div>
    </div>
  </section>
  )
}

export default Projects
