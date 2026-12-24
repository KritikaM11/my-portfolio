import { SectionHeading } from './ui'

const About = () => (
  <section id="about" className="section">
    <div className="container">
      <SectionHeading eyebrow="About" title="Problem solver who likes shipping" />
      <div className="about-grid">
        <div className="about-text" data-reveal>
          <p>
            I’m a full-stack developer based in Bhopal, building MERN applications with real-time communication,
            secure sign-in and online payments. I combine strong engineering fundamentals with hands-on product
            building.
          </p>
          <p>
            I’m a problem solver with <strong>strong analytical and communication skills</strong>. Solving 500+ DSA
            problems and playing state-level chess taught me to think several steps ahead. Team code reviews and
            hackathon finals taught me to explain my ideas clearly.
          </p>
          <p>
            With a deep interest in interactive interfaces and real-time systems, I focus on turning complex ideas
            into clean, fast and engaging user experiences.
          </p>
        </div>
        <ul className="focus" data-reveal>
          <li><strong>Full-stack delivery</strong>From database schema to deployed interface.</li>
          <li><strong>Real-time features</strong>Video, messaging and screen sharing with WebRTC and Socket.io.</li>
          <li><strong>Strong fundamentals</strong>500+ DSA problems solved, plus DBMS, OS and networks.</li>
          <li><strong>Ready to learn</strong>Completed Cisco programs in AI, cybersecurity and networking, and keen to pick up whatever a role needs.</li>
        </ul>
      </div>
    </div>
  </section>
)

export default About
