import { useEffect, useState } from 'react';
import { FaChevronLeft, FaChevronRight, FaQuoteLeft } from 'react-icons/fa';
import SectionHeader from './SectionHeader.jsx';
import { testimonials } from '../data/portfolio.js';

function Testimonials() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setActive((value) => (value + 1) % testimonials.length), 4800);
    return () => clearInterval(timer);
  }, []);

  const testimonial = testimonials[active];

  return (
    <section className="page-section">
      <div className="container">
        <SectionHeader
          eyebrow="Testimonials"
          title="What collaborators say"
          description="Quotation cards designed for lecturers, clients, and student collaborators."
        />
        <div className="testimonial-carousel" data-aos="fade-up">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() => setActive((value) => (value - 1 + testimonials.length) % testimonials.length)}
          >
            <FaChevronLeft />
          </button>
          <article className="testimonial-card">
            <FaQuoteLeft aria-hidden="true" />
            <p>{testimonial.quote}</p>
            <h3>{testimonial.name}</h3>
            <span>{testimonial.role}</span>
          </article>
          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() => setActive((value) => (value + 1) % testimonials.length)}
          >
            <FaChevronRight />
          </button>
        </div>
        <div className="carousel-dots" aria-hidden="true">
          {testimonials.map((item, index) => (
            <span key={item.name} className={index === active ? 'active' : ''} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
