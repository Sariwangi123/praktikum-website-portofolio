import { useEffect, useMemo, useState } from 'react';
import AOS from 'aos';
import { Element } from 'react-scroll';
import { ToastProvider } from './components/ToastContext.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import TechStack from './components/TechStack.jsx';
import Skills from './components/Skills.jsx';
import Journey from './components/Journey.jsx';
import Experience from './components/Experience.jsx';
import Projects from './components/Projects.jsx';
import Certificates from './components/Certificates.jsx';
import GithubStats from './components/GithubStats.jsx';
import Testimonials from './components/Testimonials.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import LoadingScreen from './components/LoadingScreen.jsx';
import ScrollProgress from './components/ScrollProgress.jsx';
import BackToTop from './components/BackToTop.jsx';
import FloatingShapes from './components/FloatingShapes.jsx';

const sections = [
  ['home', Hero],
  ['about', About],
  ['stack', TechStack],
  ['skills', Skills],
  ['journey', Journey],
  ['experience', Experience],
  ['projects', Projects],
  ['certificates', Certificates],
  ['github', GithubStats],
  ['testimonials', Testimonials],
  ['contact', Contact],
];

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'dark');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    AOS.init({ duration: 850, once: true, easing: 'ease-out-cubic', offset: 80 });
    const timer = setTimeout(() => setLoading(false), 850);
    return () => clearTimeout(timer);
  }, []);

  const navItems = useMemo(
    () => [
      { id: 'home', label: 'Home' },
      { id: 'about', label: 'About' },
      { id: 'stack', label: 'Stack' },
      { id: 'skills', label: 'Skills' },
      { id: 'journey', label: 'Journey' },
      { id: 'projects', label: 'Projects' },
      { id: 'contact', label: 'Contact' },
    ],
    [],
  );

  return (
    <ToastProvider>
      {loading && <LoadingScreen />}
      <ScrollProgress />
      <Navbar navItems={navItems} theme={theme} setTheme={setTheme} />
      <main>
        <FloatingShapes />
        {sections.map(([id, Component]) => (
          <Element name={id} id={id} key={id}>
            <Component />
          </Element>
        ))}
      </main>
      <Footer navItems={navItems} />
      <BackToTop />
    </ToastProvider>
  );
}

export default App;
