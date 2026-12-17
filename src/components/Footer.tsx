import React from 'react';
import { scrollToTarget } from '../lib/motion';

export const Footer: React.FC = () => {
  const scrollToTop = () => scrollToTarget(0);

  return (
    <footer id="a-footer">
      <ul>
        <li>
          <p style={{ margin: 0 }}>All Rights Reserved © 2026</p>
        </li>
        <li>
          <a href="#h-hero">Teoor Technologies</a>
        </li>
        <li>
          <button onClick={scrollToTop}>↑ Back to top</button>
        </li>
      </ul>
    </footer>
  );
};
