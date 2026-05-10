import React, { useEffect, useRef } from 'react';

const FloatingParticles = ({ type = 'petals', count = 30 }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize);
    resize();

    class Particle {
      constructor() {
        this.init();
      }

      init() {
        this.x = Math.random() * canvas.width;
        this.y = -20;
        this.size = Math.random() * 15 + 5;
        this.speedX = Math.random() * 2 - 1;
        this.speedY = Math.random() * 1 + 0.5;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 2 - 1;
        this.opacity = Math.random() * 0.5 + 0.3;
        
        // Colors based on type
        if (type === 'petals') {
          const colors = ['#F4A7B9', '#FFC0CB', '#FFFFFF', '#D4AF37'];
          this.color = colors[Math.floor(Math.random() * colors.length)];
        } else {
          this.color = '#D4AF37'; // Sparkles
          this.size = Math.random() * 3 + 1;
        }
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX + Math.sin(this.y / 50); // Swaying effect
        this.rotation += this.rotationSpeed;

        if (this.y > canvas.height + 20) {
          this.init();
        }
      }

      draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;

        if (type === 'petals') {
          // Draw an oval leaf/petal shape
          ctx.beginPath();
          ctx.ellipse(0, 0, this.size, this.size / 2, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Draw a small circle for sparkles
          ctx.beginPath();
          ctx.arc(0, 0, this.size, 0, Math.PI * 2);
          ctx.shadowBlur = 10;
          ctx.shadowColor = this.color;
          ctx.fill();
        }
        ctx.restore();
      }
    }

    const particles = Array.from({ length: count }, () => new Particle());

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [type, count]);

  return <canvas ref={canvasRef} className="canvas-container" />;
};

export default FloatingParticles;
