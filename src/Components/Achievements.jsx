import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { achievements } from '../data'
import { ExternalLink, Icon, SectionHeading } from './ui'
import { spotlight } from './spotlight'

gsap.registerPlugin(ScrollTrigger)

const Logo = ({ logo, org }) => (
  <span className="award-logo">
    {logo ? <img src={logo} alt={org} loading="lazy" /> : <span aria-hidden="true">♞</span>}
  </span>
)

const Proof = ({ link, proof, title }) => link && (
  <ExternalLink className="cert-link" href={link} aria-label={`${proof}: ${title}`}>
    {proof} <Icon name="arrow" size={15} />
  </ExternalLink>
)

const Achievements = () => {
  const section = useRef(null)

  // Ranks count down to their final value, then each path fills in round by round.
  useLayoutEffect(() => {
    const media = gsap.matchMedia(section)
    media.add('(prefers-reduced-motion: no-preference)', () => {
      let active = true
      const cards = gsap.utils.toArray('.award-main')
      cards.forEach((card) => {
        const rank = card.querySelector('[data-from]')
        // Read from data, never from the text on screen, which changes during the count.
        const { from, to } = rank.dataset
        const count = { value: Number(from) }
        const timeline = gsap.timeline({ scrollTrigger: { trigger: card, start: 'top 72%', once: true } })
        timeline
          .to(count, {
            value: Number(to),
            duration: 1.6,
            ease: 'expo.out',
            onUpdate: () => { if (active) rank.textContent = Math.round(count.value).toLocaleString('en-US') },
          })
          .from(card.querySelectorAll('.path li'), { opacity: 0, x: -14, duration: 0.45, stagger: 0.22 }, 0.3)
      })
      return () => {
        active = false
        cards.forEach((card) => {
          const rank = card.querySelector('[data-from]')
          rank.textContent = rank.dataset.to
        })
      }
    })
    return () => media.revert()
  }, [])

  const main = achievements.filter((item) => item.path)
  const others = achievements.filter((item) => !item.path)

  return (
    <section id="achievements" className="section section-alt" ref={section}>
      <div className="container">
        <SectionHeading eyebrow="Achievements" title="Tested in national competitions"
          text="Two national finals in one year, both decided by building something that works." />

        <div className="award-grid">
          {main.map((item) => (
            <article key={item.title} className="card award award-main" style={{ '--brand-a': item.colors[0], '--brand-b': item.colors[1] }}
              onPointerMove={spotlight} data-reveal>
              <div className="award-top">
                <Logo {...item} />
                <span className="award-date">{item.date}</span>
              </div>
              <p className="award-rank">
                <small>Top</small><strong data-from={item.from} data-to={item.rank}>{item.rank}</strong><span>{item.scope}</span>
              </p>
              <h3>{item.title}</h3>
              <p className="award-text">{item.text}</p>
              <ol className="path">
                {item.path.map(([name, detail]) => (
                  <li key={name}><strong>{name}</strong>{detail}</li>
                ))}
              </ol>
              <Proof {...item} />
            </article>
          ))}

          {others.map((item) => (
            <article key={item.title} className="card award award-small" onPointerMove={spotlight} data-reveal>
              <Logo {...item} />
              <div>
                <span className="eyebrow">{item.rank}</span>
                <h3>{item.title}</h3>
                <p className="award-text">{item.text}</p>
                <Proof {...item} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Achievements
