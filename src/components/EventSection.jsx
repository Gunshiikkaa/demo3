import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const EventSection = ({ 
  title, 
  subtitle, 
  date, 
  time, 
  location, 
  image, 
  accentColor, 
  description,
  id
}) => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background parallax
      gsap.to(bgRef.current, {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });

      // Content reveal with "pop" effect
      gsap.from(contentRef.current, {
        y: 150,
        scale: 0.8,
        opacity: 0,
        duration: 1.8,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id={id} ref={sectionRef} className="section" style={{ minHeight: '120vh' }}>
      <img 
        ref={bgRef}
        src={image} 
        alt={title} 
        className="bg-image" 
        style={{ top: '-10%', height: '120%' }}
      />
      <div className="overlay" style={{ background: `linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.8))` }} />
      
      <div ref={contentRef} className="content glass-card">
        <h3 className="serif" style={{ color: accentColor, letterSpacing: '0.4em', fontSize: '0.9rem', marginBottom: '1rem' }}>
          {subtitle}
        </h3>
        <h2 className="cursive" style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', marginBottom: '1rem' }}>
          {title}
        </h2>
        
        <div style={{ margin: '2rem 0', padding: '1.5rem 0', borderTop: '1px solid rgba(255,255,255,0.1)', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <p className="serif" style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{date}</p>
          <p className="serif" style={{ fontSize: '0.9rem', opacity: 0.7 }}>{time}</p>
          <p className="serif" style={{ fontSize: '0.9rem', opacity: 0.7, marginTop: '1rem', letterSpacing: '0.1em' }}>{location}</p>
        </div>

        <p style={{ fontSize: '1rem', opacity: 0.9, maxWidth: '500px', margin: '0 auto 2rem' }}>
          {description}
        </p>

        <button className="btn-gold">VIEW DETAILS</button>
      </div>
    </section>
  );
};

export default EventSection;
