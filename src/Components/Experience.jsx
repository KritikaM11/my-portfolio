import { certificates, experience, profile } from '../data'
import { ExternalLink, Icon, SectionHeading } from './ui'
import { spotlight } from './spotlight'

const Experience = () => (
  <section id="experience" className="section">
    <div className="container">
      <SectionHeading eyebrow="Experience & education" title="Where I’ve built and learned" />
      <div className="experience-grid">
        <div>
          <ol className="timeline">
            {experience.map(({ role, org, date, points }) => (
              <li key={role} data-reveal>
                <span className="timeline-date">{date}</span>
                <h3>{role}</h3>
                <span className="eyebrow">{org}</span>
                <ul className="points">{points.map((point) => <li key={point}>{point}</li>)}</ul>
              </li>
            ))}
          </ol>
          <ExternalLink className="card leetcode" href={profile.leetcode} onPointerMove={spotlight} data-reveal>
            <strong className="gradient-text">500+</strong>
            <span>DSA problems solved on LeetCode, with a focus on time and space optimization</span>
            <Icon name="arrow" />
          </ExternalLink>
        </div>

        <div data-reveal>
          <h3 className="certs-title">Certifications</h3>
          <ul className="card certs">
            {certificates.map(({ title, issuer, link }) => (
              <li key={title}>
                <ExternalLink href={link}>
                  <span><strong>{title}</strong>{issuer}</span>
                  <Icon name="arrow" size={17} />
                </ExternalLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
)

export default Experience
