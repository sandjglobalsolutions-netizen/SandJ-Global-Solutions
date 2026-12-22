
import React, { useEffect, useRef } from 'react';

export default function Hero() {
  const heroCanvasRef = useRef(null);

  useEffect(() => {
    const heroCanvas = heroCanvasRef.current;
    if (!heroCanvas) return undefined;

    const ctx = heroCanvas.getContext('2d');
    let width = 0;
    let height = 0;
    let dots = [];
    let animId = null;

    function resizeHeroCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = heroCanvas.clientWidth;
      height = heroCanvas.clientHeight;
      heroCanvas.width = width * dpr;
      heroCanvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(72, Math.max(28, Math.floor(width / 22)));
      dots = [];

      for (let i = 0; i < count; i += 1) {
        const biasRight = Math.random() > 0.25;
        dots.push({
          x: biasRight ? width * (0.38 + Math.random() * 0.6) : Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.24,
          vy: (Math.random() - 0.5) * 0.24,
          r: 1 + Math.random() * 1.8,
          cyan: Math.random() > 0.52,
        });
      }
    }

    function drawHeroParticles() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < dots.length; i += 1) {
        const a = dots[i];
        a.x += a.vx;
        a.y += a.vy;

        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        for (let j = i + 1; j < dots.length; j += 1) {
          const b = dots[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);

          if (dist < 130) {
            const alpha = (1 - dist / 130) * 0.19;
            ctx.strokeStyle =
              a.cyan || b.cyan
                ? `rgba(17, 197, 232, ${alpha})`
                : `rgba(255, 255, 255, ${alpha * 0.85})`;

            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = a.cyan
          ? 'rgba(17, 197, 232, 0.65)'
          : 'rgba(255, 255, 255, 0.45)';
        ctx.fill();
      }

      animId = requestAnimationFrame(drawHeroParticles);
    }

    resizeHeroCanvas();
    drawHeroParticles();
    window.addEventListener('resize', resizeHeroCanvas);

    return () => {
      window.removeEventListener('resize', resizeHeroCanvas);
      if (animId !== null) cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <section className="hero" id="home">
      <video
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="assets/cta-skyscrapers.png"
        aria-hidden="true"
        tabIndex={-1}
      >
        <source src="assets/Video_01.mp4" type="video/mp4" />
      </video>

      <div className="hero-glow" />
      <canvas id="heroCanvas" ref={heroCanvasRef} aria-hidden="true" />

      <div className="container hero-content">
        <div className="hero-copy">

          <div className="eyebrow dark no-diamond">
            SandJ Global Solutions | Beyond Horizons
          </div>

          <h1 className="hero-title">
            Connecting People, Businesses{' '}
            <span className="accent">
              &amp; <b>Opportunities.</b>
            </span>
          </h1>

          <p className="hero-desc">
            SandJ Global Solutions delivers recruitment, staffing,
            talent acquisition, technology and business solutions.
            We help organisations connect with the right people,
            resources and opportunities to achieve sustainable growth.
          </p>

          <div className="hero-ctas">
            <a href="#services" className="btn btn-cyan">
              Explore Our Services
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </a>

            <a href="#purpose" className="btn btn-outline-light">
              Discover Our Vision
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
