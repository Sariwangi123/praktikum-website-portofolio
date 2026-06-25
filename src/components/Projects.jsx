import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import SectionHeader from './SectionHeader.jsx';
import { projects } from '../data/portfolio.js';

function Projects() {
  const [active, setActive] = useState('All');
  const categories = useMemo(() => ['All', ...new Set(projects.map((project) => project.category))], []);
  const visibleProjects = active === 'All' ? projects : projects.filter((project) => project.category === active);

  return (
    <section className="page-section muted-section">
      <div className="container">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Six project concepts with production-ready presentation"
          description="Filter by category to see cloud, web, DevOps, and networking work."
        />
        <div className="filter-row" role="tablist" aria-label="Project categories">
          {categories.map((category) => (
            <button
              className={active === category ? 'active' : ''}
              key={category}
              type="button"
              onClick={() => setActive(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <motion.article
              className="project-card"
              key={project.title}
              layout
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              data-aos="fade-up"
            >
              <img src={project.image} alt="" loading="lazy" />
              <div className="project-content">
                <span className="project-category">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="badge-row">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                <div className="project-actions">
                  <a href="https://github.com/" target="_blank" rel="noreferrer">
                    <FaGithub /> GitHub
                  </a>
                  <a href="#home" aria-label={`${project.title} live demo`}>
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
