import React, { useEffect } from 'react';
import Lenis from 'lenis';
import Hero from './components/Hero';
import EventSection from './components/EventSection';
import FloatingParticles from './components/FloatingParticles';
import Navigation from './components/Navigation';
import CustomCursor from './components/CustomCursor';

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  const events = [
    {
      id: 'haldi',
      title: 'Pithi & Haldi',
      subtitle: 'THE GOLDEN MORNING',
      date: 'SEPTEMBER 24, 2026',
      time: '10:00 AM ONWARDS',
      location: 'THE SUNLIT LAWNS, RAAS DEVIGARH',
      image: '/assets/haldi.png',
      accentColor: '#FFB800',
      description: 'A celebration of sunshine and tradition. Join us as we are blessed with the golden touch of turmeric amidst traditional folk music and marigold blooms.'
    },
    {
      id: 'sangeet',
      title: 'A Night of Stars',
      subtitle: 'THE GLAMOROUS SANGEET',
      date: 'SEPTEMBER 24, 2026',
      time: '07:30 PM ONWARDS',
      location: 'THE MOONLIGHT BALLROOM',
      image: '/assets/sangeet.png',
      accentColor: '#4CC9F0',
      description: 'An evening of dance, music, and celebration. Let the rhythm of our hearts meet the beats of the dhol in a night filled with performances and joy.'
    },
    {
      id: 'cocktail',
      title: 'Royal Spirits',
      subtitle: 'THE COCKTAIL SOIRÉE',
      date: 'SEPTEMBER 25, 2026',
      time: '08:00 PM ONWARDS',
      location: 'THE FLOATING PAVILION',
      image: '/assets/cocktail.png',
      accentColor: '#D4AF37',
      description: 'A modern royal celebration. Raise a glass to love and laughter under the canopy of a thousand fairy lights and the starlit sky.'
    },
    {
      id: 'reception',
      title: 'The Grand Finale',
      subtitle: 'THE ROYAL RECEPTION',
      date: 'SEPTEMBER 26, 2026',
      time: '08:00 PM ONWARDS',
      location: 'THE PALACE GARDENS',
      image: '/assets/reception.png',
      accentColor: '#9D4EDD',
      description: 'The final chapter of our fairytale. Join us for an opulent evening of fine dining and celebration as we embark on our new journey together.'
    }
  ];

  return (
    <div className="app">
      <CustomCursor />
      <Navigation />
      <FloatingParticles type="petals" count={40} />
      <FloatingParticles type="sparkles" count={60} />
      
      <main>
        <Hero />
        
        {events.map((event) => (
          <EventSection key={event.id} {...event} />
        ))}

        {/* Footer */}
        <section className="section" style={{ minHeight: '60vh', background: '#050505' }}>
          <div className="content">
            <h2 className="cursive" style={{ fontSize: '3rem', color: 'var(--gold)' }}>We look forward to celebrating with you.</h2>
            <p className="serif" style={{ marginTop: '2rem', letterSpacing: '0.2em', opacity: 0.6 }}>#VATSALWEDSMUSKAN</p>
            <div style={{ marginTop: '4rem', fontSize: '0.7rem', opacity: 0.4 }}>
              DESIGNED WITH LOVE FOR THE ROYAL COUPLE
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
