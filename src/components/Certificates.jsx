import { FaAward, FaExternalLinkAlt } from 'react-icons/fa';
import SectionHeader from './SectionHeader.jsx';
import { certificates } from '../data/portfolio.js';

function Certificates() {
  return (
    <section className="page-section">
      <div className="container">
        <SectionHeader
          eyebrow="Certificates"
          title="Continuous learning credentials"
          description="Certificate cards are ready to connect to public credential URLs."
        />
        <div className="certificate-grid">
          {certificates.map((certificate) => (
            <article className="certificate-card" key={certificate.title} data-aos="zoom-in">
              <FaAward aria-hidden="true" />
              <h3>{certificate.title}</h3>
              <p>{certificate.issuer}</p>
              <span>{certificate.date}</span>
              <a href="#contact">
                View <FaExternalLinkAlt />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certificates;
