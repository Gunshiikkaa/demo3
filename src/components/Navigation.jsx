import React, { useState, useEffect } from 'react';

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'HOME', href: '#' },
    { name: 'HALDI', href: '#haldi' },
    { name: 'SANGEET', href: '#sangeet' },
    { name: 'COCKTAIL', href: '#cocktail' },
    { name: 'RECEPTION', href: '#reception' }
  ];

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      padding: scrolled ? '1rem 4rem' : '2rem 4rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      zIndex: 100,
      transition: 'all 0.5s ease',
      background: scrolled ? 'rgba(10, 10, 10, 0.8)' : 'transparent',
      backdropFilter: scrolled ? 'blur(10px)' : 'none'
    }}>
      <div className="cursive" style={{ fontSize: '1.5rem', color: 'var(--gold)' }}>K&D</div>
      
      <div style={{ display: 'flex', gap: '2rem' }}>
        {navItems.map((item) => (
          <a 
            key={item.name}
            href={item.href}
            className="serif"
            style={{ 
              textDecoration: 'none', 
              color: 'var(--ivory)', 
              fontSize: '0.7rem', 
              letterSpacing: '0.2em',
              transition: 'color 0.3s ease'
            }}
            onMouseOver={(e) => e.target.style.color = 'var(--gold)'}
            onMouseOut={(e) => e.target.style.color = 'var(--ivory)'}
          >
            {item.name}
          </a>
        ))}
      </div>

      <button className="btn-gold" style={{ padding: '0.5rem 1.5rem', fontSize: '0.6rem' }}>RSVP</button>
    </nav>
  );
};

export default Navigation;
