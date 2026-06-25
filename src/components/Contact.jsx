import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa';
import SectionHeader from './SectionHeader.jsx';
import { useToast } from './ToastContext.jsx';

const contactCards = [
  { label: 'Email', value: 'rizky@example.com', icon: FaEnvelope, href: 'mailto:rizky@example.com' },
  { label: 'Phone', value: '+62 812 3456 7890', icon: FaPhoneAlt, href: 'tel:+6281234567890' },
  { label: 'LinkedIn', value: 'linkedin.com/in/rizky', icon: FaLinkedin, href: 'https://www.linkedin.com/' },
  { label: 'GitHub', value: 'github.com/rizky', icon: FaGithub, href: 'https://github.com/' },
];

function Contact() {
  const toast = useToast();

  const handleSubmit = (event) => {
    event.preventDefault();
    event.currentTarget.reset();
    toast?.showToast('Message prepared successfully. Connect the form to an email service next.');
  };

  return (
    <section className="page-section muted-section">
      <div className="container">
        <SectionHeader
          eyebrow="Contact"
          title="Ready to collaborate on cloud-ready web projects"
          description="Use these channels for projects, mentoring, internships, or DevOps learning opportunities."
        />
        <div className="contact-layout">
          <div className="contact-cards" data-aos="fade-right">
            {contactCards.map(({ label, value, icon: Icon, href }) => (
              <a className="contact-card" href={href} key={label} target="_blank" rel="noreferrer">
                <Icon aria-hidden="true" />
                <span>{label}</span>
                <strong>{value}</strong>
              </a>
            ))}
            <div className="map-card" aria-label="Google Maps placeholder">
              <FaMapMarkerAlt aria-hidden="true" />
              <strong>Jakarta, Indonesia</strong>
              <span>Google Maps placeholder for future location embed</span>
            </div>
          </div>
          <form className="contact-form glass-panel" onSubmit={handleSubmit} data-aos="fade-left">
            <label>
              Name
              <input type="text" name="name" required placeholder="Your name" />
            </label>
            <label>
              Email
              <input type="email" name="email" required placeholder="you@example.com" />
            </label>
            <label>
              Message
              <textarea name="message" rows="5" required placeholder="Tell me about your project" />
            </label>
            <button className="btn-premium" type="submit">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
