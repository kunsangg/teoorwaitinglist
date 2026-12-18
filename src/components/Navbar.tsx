import React, { useState, useEffect } from 'react';

interface NavbarProps {
  onScrollTo: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onScrollTo }) => {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      // Tuck away while reading downwards, return on any upward scroll
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > window.innerHeight * 0.6);
        lastY = y;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      id="a-menu"
      className={`${scrolled ? 'scrolled' : ''} ${hidden ? 'is-hidden' : ''}`.trim()}
      aria-label="Main Navigation"
    >
      <ul>
        <div className="nav-left">
          <li>
            <a onClick={() => onScrollTo('s-work')}>Features</a>
          </li>
        </div>

        <div className="nav-right">
          <li>
            <a onClick={() => onScrollTo('s-contact')}>Apply Now →</a>
          </li>
        </div>
      </ul>
    </nav>
  );
};
