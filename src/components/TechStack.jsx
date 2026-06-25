import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader.jsx';
import { techStack } from '../data/portfolio.js';

function TechStack() {
  return (
    <section className="page-section muted-section">
      <div className="container">
        <SectionHeader
          eyebrow="Technology Stack"
          title="Tools I use to build, ship, and improve"
          description="A practical blend of frontend, Linux, cloud, networking, and DevOps fundamentals."
        />
        <div className="tech-grid">
          {techStack.map(({ name, icon: Icon }, index) => (
            <motion.article
              className="tech-card"
              key={name}
              data-aos="zoom-in"
              data-aos-delay={(index % 8) * 45}
              whileHover={{ y: -8, rotate: index % 2 === 0 ? 1 : -1 }}
            >
              <Icon aria-hidden="true" />
              <span>{name}</span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TechStack;
