import { Link } from 'react-scroll';
import { socialLinks } from '../data/portfolio.js';

function Footer({ navItems }) {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Link to="home" smooth duration={550} className="brand footer-brand">
            <span>R</span> Rizky
          </Link>
          <p>Cloud Computing, DevOps, Linux, and software development portfolio.</p>
        </div>
        <nav aria-label="Footer navigation">
          {navItems.map((item) => (
            <Link key={item.id} to={item.id} smooth offset={-78} duration={550}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="footer-social">
          {socialLinks.map(({ label, icon: Icon, href }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
              <Icon />
            </a>
          ))}
        </div>
      </div>
      <div className="footer-bottom">
        <span>Copyright © {new Date().getFullYear()} Rizky. All rights reserved.</span>
      </div>
    </footer>
  );
}

export default Footer;
