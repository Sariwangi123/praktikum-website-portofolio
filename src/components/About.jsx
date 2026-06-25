import CountUp from 'react-countup';
import { FaBullseye, FaGraduationCap, FaLightbulb, FaUserTie } from 'react-icons/fa';
import SectionHeader from './SectionHeader.jsx';
import { profileStats } from '../data/portfolio.js';

const highlights = [
  { icon: FaGraduationCap, label: 'Education', text: 'Cloud Computing & DevOps Fundamentals student.' },
  { icon: FaUserTie, label: 'Current Position', text: 'Frontend learner and junior cloud practitioner.' },
  { icon: FaBullseye, label: 'Career Goals', text: 'Become a cloud engineer with strong product instincts.' },
  { icon: FaLightbulb, label: 'Mission & Vision', text: 'Build reliable, useful, and accessible digital products.' },
];

function About() {
  return (
    <section className="page-section">
      <div className="container">
        <SectionHeader
          eyebrow="About Me"
          title="A production-minded student growing into cloud engineering"
          description="I care about clean interfaces, repeatable deployments, and systems that are easy for teams to understand."
        />
        <div className="about-layout">
          <div className="glass-panel" data-aos="fade-right">
            <p>
              I am Rizky, a Cloud Computing & DevOps Fundamentals student who enjoys connecting
              frontend craftsmanship with infrastructure awareness. My learning path combines React,
              Bootstrap, Linux, Docker, Nginx, GitHub Actions, and cloud deployment fundamentals.
            </p>
            <p>
              This portfolio is designed as a semester project and as a recruiter-facing showcase:
              component-based, responsive, animated, Docker-ready, and built with maintainability in mind.
            </p>
          </div>
          <div className="highlight-grid" data-aos="fade-left">
            {highlights.map(({ icon: Icon, label, text }) => (
              <article className="mini-card" key={label}>
                <Icon aria-hidden="true" />
                <h3>{label}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="stats-grid" data-aos="fade-up">
          {profileStats.map((stat) => (
            <article className="stat-card" key={stat.label}>
              <strong>
                <CountUp end={stat.value} duration={2.3} enableScrollSpy scrollSpyOnce />
                {stat.suffix}
              </strong>
              <span>{stat.label}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
