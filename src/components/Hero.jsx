import { useEffect, useRef } from 'react';
import Typed from 'typed.js';
import { Link } from 'react-scroll';
import { motion } from 'framer-motion';
import { FaDownload, FaPaperPlane, FaRocket } from 'react-icons/fa';
import { socialLinks } from '../data/portfolio.js';

function Hero() {
  const typedTarget = useRef(null);

  useEffect(() => {
    const typed = new Typed(typedTarget.current, {
      strings: ['Cloud Computing', 'DevOps Engineer', 'Linux Enthusiast', 'Software Developer'],
      typeSpeed: 54,
      backSpeed: 34,
      backDelay: 1250,
      loop: true,
    });
    return () => typed.destroy();
  }, []);

  return (
    <section className="hero-section section-full">
      <div className="hero-bg" aria-hidden="true" />
      <div className="container hero-grid">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
        >
          <span className="eyebrow">Modern Tech Portfolio</span>
          <h1>Hello, I'm Rizky</h1>
          <p className="hero-typed">
            I build with <span ref={typedTarget} />
          </p>
          <p className="hero-description">
            Cloud Computing & DevOps Fundamentals student focused on clean frontend architecture,
            Linux workflows, containerized deployments, and production-ready web experiences.
          </p>
          <div className="hero-actions">
            <a className="btn-premium" href="/Rizky-CV.txt" download>
              <FaDownload /> Download CV
            </a>
            <Link className="btn-ghost" to="projects" smooth offset={-78} duration={550}>
              <FaRocket /> View Projects
            </Link>
            <Link className="btn-ghost" to="contact" smooth offset={-78} duration={550}>
              <FaPaperPlane /> Contact Me
            </Link>
          </div>
          <div className="social-row" aria-label="Social links">
            {socialLinks.map(({ label, icon: Icon, href }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
                <Icon />
              </a>
            ))}
          </div>
        </motion.div>
        <motion.div
          className="hero-portrait-wrap"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.15 }}
        >
          <div className="portrait-glow" />
          <img
            className="hero-portrait"
            src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=680&q=85"
            alt="Professional portrait of Rizky"
            loading="eager"
          />
          <div className="floating-badge top">Docker Ready</div>
          <div className="floating-badge bottom">Cloud Mindset</div>
        </motion.div>
      </div>
      <Link className="scroll-indicator" to="about" smooth offset={-78} duration={550} aria-label="Scroll to about">
        <span />
      </Link>
    </section>
  );
}

export default Hero;
