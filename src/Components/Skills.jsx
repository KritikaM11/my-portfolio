import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { Flip } from 'gsap/Flip'
import { evidence, roles, skills } from '../data'
import { Icon, SectionHeading } from './ui'

gsap.registerPlugin(Flip)

const Skills = () => {
  const [role, setRole] = useState(roles[0])
  const [skill, setSkill] = useState(null)
  const grid = useRef(null)
  const before = useRef(null)
  const panel = useRef(null)

  const chooseRole = (next) => {
    before.current = Flip.getState(grid.current.children)
    setRole(next)
    setSkill(null)
  }

  // Slide tiles from where they were to their new order.
  useLayoutEffect(() => {
    if (!before.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const animation = Flip.from(before.current, { duration: 0.6, ease: 'power3.inOut', stagger: 0.012 })
    before.current = null
    return () => animation.progress(1)
  }, [role])

  // On small screens the panel sits above the tiles, so bring it back into view.
  useLayoutEffect(() => {
    if (skill) panel.current.scrollIntoView({ block: 'nearest' })
  }, [skill])

  const relevant = role.skills.map((name) => skills.find((item) => item.name === name))
  const ordered = [...relevant, ...skills.filter((item) => !relevant.includes(item))]
  const proof = (skill ? skill.used : role.proof).map(([key, text]) => ({ ...evidence[key], text }))

  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <SectionHeading eyebrow="Skills" title="Skills backed by real work"
          text="Choose a role to see what I’d bring to it, or select a skill to see where I’ve used it." />

        <div className="role-tabs" role="group" aria-label="Role" data-reveal>
          {roles.map((item) => (
            <button key={item.name} aria-pressed={item === role} onClick={() => chooseRole(item)}>{item.name}</button>
          ))}
        </div>

        <div className="explorer" data-reveal>
          <ul className="skill-tiles" ref={grid}>
            {ordered.map((item) => (
              <li key={item.name} data-flip-id={item.name}>
                <button className={`skill-tile ${relevant.includes(item) ? '' : 'dimmed'}`}
                  aria-pressed={skill === item} onClick={() => setSkill(skill === item ? null : item)}>
                  {item.icon
                    ? <img src={item.icon} alt="" className={item.mono ? 'mono' : ''} width="30" height="30" />
                    : <span className="glyph" aria-hidden="true">{item.glyph}</span>}
                  {item.name}
                </button>
              </li>
            ))}
          </ul>

          <aside ref={panel} className="card proof" aria-live="polite">
            <div key={skill?.name || role.name} className="proof-body">
              <span className="eyebrow">{!skill ? 'Why I fit' : proof.length ? 'Where I’ve used it' : 'Skill'}</span>
              <h3>{skill ? skill.name : role.name}</h3>
              {!skill && <p>{role.pitch}</p>}
              {proof.length === 0 && <p>Part of my toolkit alongside the projects on this page.</p>}
              <ul>
                {proof.map(({ name, href, text }) => (
                  <li key={name}>
                    <a href={href}><strong>{name} <Icon name="arrow" size={14} /></strong>{text}</a>
                  </li>
                ))}
              </ul>
              {skill && <button className="proof-back" onClick={() => setSkill(null)}>← Back to {role.name}</button>}
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default Skills
