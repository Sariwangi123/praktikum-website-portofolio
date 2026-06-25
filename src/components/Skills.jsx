import { useEffect, useRef, useState } from 'react';
import SectionHeader from './SectionHeader.jsx';
import { skills } from '../data/portfolio.js';

function Skills() {
  const [active, setActive] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setActive(true);
      },
      { threshold: 0.25 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="page-section" ref={ref}>
      <div className="container">
        <SectionHeader
          eyebrow="Skills"
          title="Balanced skills for frontend and deployment work"
          description="The percentages represent current learning confidence and project exposure."
        />
        <div className="skills-panel" data-aos="fade-up">
          {skills.map((skill) => (
            <article className="skill-row" key={skill.name}>
              <div className="skill-meta">
                <div>
                  <h3>{skill.name}</h3>
                  <p>{skill.detail}</p>
                </div>
                <strong>{skill.value}%</strong>
              </div>
              <div className="skill-track" aria-label={`${skill.name} ${skill.value}%`}>
                <span style={{ width: active ? `${skill.value}%` : 0 }} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
