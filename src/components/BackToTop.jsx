import { useEffect, useState } from 'react';
import { Link } from 'react-scroll';
import { FaArrowUp } from 'react-icons/fa';

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <Link
      className={`back-to-top ${visible ? 'show' : ''}`}
      to="home"
      smooth
      duration={550}
      aria-label="Back to top"
    >
      <FaArrowUp />
    </Link>
  );
}

export default BackToTop;
