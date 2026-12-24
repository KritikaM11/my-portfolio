import { profile, stats } from '../data'
import { ExternalLink, Icon } from './ui'

const Hero = () => (
  <section id="top" className="hero">
    <div className="container hero-intro">
      <p className="badge" data-intro><span className="dot" />Open to SDE, Full Stack (MERN), Frontend and Backend roles</p>
      <h1 aria-label="Kritika Mittal">
        <span className="word" aria-hidden="true"><span data-word>Kritika</span></span>{' '}
        <span className="word" aria-hidden="true"><span data-word className="gradient-text">Mittal</span></span>
      </h1>
      <p className="hero-role" data-intro>Software Developer</p>
      <p className="lead" data-intro>
        I turn ideas into full-stack products that are live, from real-time video calls to bookings and payments.
        Final-year Computer Science student and two-time national hackathon finalist who enjoys solving hard problems.
      </p>
      <div className="hero-actions" data-intro>
        <a className="btn" href="#projects">View my work</a>
        <ExternalLink className="btn btn-ghost" href={profile.resume}>Resume <Icon name="arrow" size={16} /></ExternalLink>
        <ExternalLink className="icon-btn" href={profile.github} aria-label="GitHub"><Icon name="github" /></ExternalLink>
        <ExternalLink className="icon-btn" href={profile.linkedin} aria-label="LinkedIn"><Icon name="linkedin" /></ExternalLink>
        <ExternalLink className="icon-btn" href={profile.leetcode} aria-label="LeetCode"><Icon name="code" /></ExternalLink>
      </div>
    </div>

    <dl className="container stats" data-intro>
      {stats.map(({ value, label }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  </section>
)

export default Hero
