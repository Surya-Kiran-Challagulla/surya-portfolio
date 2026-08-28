'use client';

import { useEffect, useState } from 'react';
import { NAV } from '@/lib/content';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
      <a href="#top" className="wordmark" aria-label="Surya Kiran Challagulla — back to top">
        <span className="cap">S</span>
        <span className="rest">urya</span>
        <span className="cap" style={{ marginLeft: 8 }}>K</span>
        <span className="rest">iran</span>
        <span className="cap" style={{ marginLeft: 8 }}>C</span>
        <span className="rest">hallagulla</span>
      </a>
      <div className="nav-links">
        {NAV.map((item) => (
          <a key={item.href} href={item.href}>{item.label}</a>
        ))}
      </div>
    </nav>
  );
}
