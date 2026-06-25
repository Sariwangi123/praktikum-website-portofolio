import SectionHeader from './SectionHeader.jsx';
import { journey } from '../data/portfolio.js';

function Journey() {
  return (
    <section className="page-section muted-section">
      <div className="container">
        <SectionHeader
          eyebrow="Learning Journey"
          title="From programming basics to cloud architecture goals"
          description="A timeline of the skills and milestones behind this portfolio."
        />
        <div className="timeline journey-timeline">
          {journey.map((item, index) => (
            <article className="timeline-item" key={`${item.year}-${item.title}`} data-aos="fade-up">
              <div className="timeline-dot">{index + 1}</div>
              <div className="timeline-card">
                <span>{item.year}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Journey;
