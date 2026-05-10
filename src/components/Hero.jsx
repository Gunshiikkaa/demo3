import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Hero = () => {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade in text
      gsap.from('.hero-title', {
        y: 100,
        opacity: 0,
        duration: 2,
        ease: 'power4.out',
        delay: 0.5
      });

      gsap.from('.hero-subtitle', {
        y: 50,
        opacity: 0,
        duration: 1.5,
        ease: 'power3.out',
        delay: 1.2
      });

      // Subtle zoom on background
      gsap.to(bgRef.current, {
        scale: 1.1,
        duration: 20,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="section hero-section">
      <img 
        ref={bgRef}
        src="/assets/hero.png" 
        alt="Wedding Garden" 
        className="bg-image"
        style={{ filter: 'brightness(0.6) contrast(1.1)' }}
      />
      <div className="overlay" />
      
      <div className="content">
        <h2 className="hero-subtitle" style={{ fontSize: '1.2rem', letterSpacing: '0.5em', marginBottom: '1rem', color: 'var(--gold)' }}>
          THE CELEBRATION OF
        </h2>
        <h1 className="hero-title cursive" style={{ fontSize: 'clamp(4rem, 10vw, 8rem)', marginBottom: '1.5rem' }}>
          Kabir & Diksha
        </h1>
        <div className="hero-subtitle serif" style={{ fontSize: '1rem', opacity: 0.8 }}>
          IN THE ENCHANTED GARDENS OF UDAIPUR
        </div>
        <div className="hero-subtitle serif" style={{ fontSize: '0.9rem', marginTop: '0.5rem', letterSpacing: '0.2em' }}>
          SEPTEMBER 24 - 26, 2026
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', opacity: 0.6 }}>
        <div style={{ width: '1px', height: '80px', background: 'linear-gradient(to bottom, var(--gold), transparent)', margin: '0 auto' }} />
        <span className="serif" style={{ fontSize: '0.7rem', letterSpacing: '0.3em', marginTop: '1rem', display: 'block' }}>SCROLL</span>
      </div>
    </section>
  );
};

export default Hero;
