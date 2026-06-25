import SectionHeader from './SectionHeader.jsx';
import { experiences } from '../data/portfolio.js';

function Experience() {
  return (
    <section className="page-section">
      <div className="container">
        <SectionHeader
          eyebrow="Experience"
          title="Practice through labs, freelance builds, and collaboration"
          description="Focused experiences that connect classroom fundamentals with real project habits."
        />
        <div className="experience-grid">
          {experiences.map((item) => (
            <article className="experience-card" key={item.company} data-aos="fade-up">
              <span>{item.duration}</span>
              <h3>{item.position}</h3>
              <h4>{item.company}</h4>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
