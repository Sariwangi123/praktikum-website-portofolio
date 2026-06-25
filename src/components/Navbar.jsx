import { useEffect, useState } from 'react';
import { Link } from 'react-scroll';
import { FaBars, FaMoon, FaSun, FaTimes } from 'react-icons/fa';

function Navbar({ navItems, theme, setTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-navbar ${scrolled ? 'solid' : ''}`}>
      <nav className="container nav-inner" aria-label="Primary navigation">
        <Link to="home" smooth duration={550} className="brand" onClick={() => setOpen(false)}>
          <span>R</span> Rizky
        </Link>
        <button
          className="nav-menu-button"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
        <div className={`nav-links ${open ? 'open' : ''}`}>
          {navItems.map((item) => (
            <Link
              key={item.id}
              to={item.id}
              smooth
              spy
              offset={-78}
              duration={550}
              activeClass="active"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <button
            type="button"
            className="theme-toggle"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            {theme === 'dark' ? <FaSun /> : <FaMoon />}
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
