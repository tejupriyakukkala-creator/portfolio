import React, { useEffect, useRef } from 'react';

interface MovingStar {
  x: number;
  y: number;
  radius: number;
  depth: number;
  vx: number;
  vy: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  color: string;
  hasGlint: boolean;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
  alpha: number;
}

const STAR_COLORS = ['#F3F5FA', '#DCE7FF', '#B5CEFF', '#D5C9FF', '#B2ECFA'];

export const StarfieldBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReduced = motionQuery.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let stars: MovingStar[] = [];
    let shootingStars: ShootingStar[] = [];
    let animationFrameId = 0;
    let lastTime = performance.now();
    let lastRenderTime = 0;
    let nextMeteorIn = 2.4;

    const createStars = () => {
      const isMobile = width < 768;
      const count = isMobile ? 75 : 175;
      stars = Array.from({ length: count }, (_, idx) => {
        const depth = Math.random() * 0.85 + 0.15; // 0.15 (far) -> 1.0 (near)
        const radius =
          depth > 0.85
            ? 1.3 + Math.random() * 0.85
            : depth > 0.48
              ? 0.8 + Math.random() * 0.65
              : 0.45 + Math.random() * 0.45;

        // Gentle diagonal cosmic drift scaled by depth
        const speedBase = (isMobile ? 6 : 9) * depth;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          radius,
          depth,
          vx: -speedBase * (0.75 + Math.random() * 0.4),
          vy: speedBase * (0.25 + Math.random() * 0.25),
          baseAlpha: 0.28 + depth * 0.62,
          twinkleSpeed: 0.9 + Math.random() * 1.8,
          twinklePhase: Math.random() * Math.PI * 2,
          color: STAR_COLORS[idx % STAR_COLORS.length],
          hasGlint: depth > 0.88 && idx % 3 === 0,
        };
      });
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createStars();
    };

    const spawnShootingStar = () => {
      const startX = width * (0.25 + Math.random() * 0.72);
      const startY = height * (0.04 + Math.random() * 0.42);
      const speed = 340 + Math.random() * 180;
      const angle = Math.PI * (0.74 + Math.random() * 0.14); // downward-left diagonal
      shootingStars.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 75 + Math.random() * 65,
        life: 0,
        maxLife: 0.85 + Math.random() * 0.45,
        alpha: 0.55 + Math.random() * 0.25,
      });
    };

    const drawFrame = (now: number, dt: number) => {
      ctx.clearRect(0, 0, width, height);
      const scrollParallax = (window.scrollY || 0) * 0.08;

      // 1. Drifting & twinkling multi-depth stars
      for (const star of stars) {
        if (!prefersReduced) {
          star.x += star.vx * dt;
          star.y += star.vy * dt;

          if (star.x < -8) star.x = width + 8;
          if (star.x > width + 8) star.x = -8;
          if (star.y < -8) star.y = height + 8;
          if (star.y > height + 8) star.y = -8;
        }

        const drawY =
          ((star.y - scrollParallax * star.depth) % height + height) % height;

        const twinkle = prefersReduced
          ? 0.85
          : 0.58 + 0.42 * Math.sin(now * 0.0012 * star.twinkleSpeed + star.twinklePhase);
        const alpha = Math.min(1, star.baseAlpha * twinkle);

        // Soft halo on closer stars
        if (star.depth > 0.65) {
          const haloRadius = star.radius * 3.6;
          const halo = ctx.createRadialGradient(
            star.x,
            drawY,
            0,
            star.x,
            drawY,
            haloRadius
          );
          halo.addColorStop(0, `rgba(108, 158, 255, ${(alpha * 0.32).toFixed(3)})`);
          halo.addColorStop(1, 'rgba(108, 158, 255, 0)');
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(star.x, drawY, haloRadius, 0, Math.PI * 2);
          ctx.fill();
        }

        // Core star point
        ctx.globalAlpha = alpha;
        ctx.fillStyle = star.color;
        ctx.beginPath();
        ctx.arc(star.x, drawY, star.radius, 0, Math.PI * 2);
        ctx.fill();

        // Subtle 4-point diffraction glint on observatory beacon stars
        if (star.hasGlint) {
          const glintLen = star.radius * (3.2 + twinkle * 1.8);
          ctx.strokeStyle = star.color;
          ctx.lineWidth = 0.65;
          ctx.globalAlpha = alpha * 0.48;
          ctx.beginPath();
          ctx.moveTo(star.x - glintLen, drawY);
          ctx.lineTo(star.x + glintLen, drawY);
          ctx.moveTo(star.x, drawY - glintLen);
          ctx.lineTo(star.x, drawY + glintLen);
          ctx.stroke();
        }
      }

      // 2. Calm occasional shooting stars
      if (!prefersReduced) {
        nextMeteorIn -= dt;
        if (nextMeteorIn <= 0) {
          spawnShootingStar();
          nextMeteorIn = 4.2 + Math.random() * 4.5;
        }

        shootingStars = shootingStars.filter((meteor) => meteor.life < meteor.maxLife);
        for (const meteor of shootingStars) {
          meteor.life += dt;
          meteor.x += meteor.vx * dt;
          meteor.y += meteor.vy * dt;

          const progress = meteor.life / meteor.maxLife;
          const fade = Math.sin(progress * Math.PI);
          const speedMag = Math.hypot(meteor.vx, meteor.vy);
          const tailX = meteor.x - (meteor.vx / speedMag) * meteor.length;
          const tailY = meteor.y - (meteor.vy / speedMag) * meteor.length;

          const grad = ctx.createLinearGradient(meteor.x, meteor.y, tailX, tailY);
          grad.addColorStop(0, `rgba(243, 245, 250, ${(meteor.alpha * fade).toFixed(3)})`);
          grad.addColorStop(0.35, `rgba(118, 215, 232, ${(meteor.alpha * 0.55 * fade).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(108, 158, 255, 0)');

          ctx.globalAlpha = 1;
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.4;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(meteor.x, meteor.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();
        }
      }

      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      if (document.visibilityState === 'hidden') {
        lastTime = now;
        return;
      }
      // Cap starfield canvas redraws to ~32fps for smooth motion with low CPU/battery impact
      if (now - lastRenderTime >= 30) {
        const dt = Math.min((now - lastTime) / 1000, 0.08);
        lastTime = now;
        lastRenderTime = now;
        drawFrame(now, dt);
      }
      if (!prefersReduced) {
        animationFrameId = window.requestAnimationFrame(tick);
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && !prefersReduced) {
        lastTime = performance.now();
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = window.requestAnimationFrame(tick);
      }
    };

    const handleMotionChange = () => {
      prefersReduced = motionQuery.matches;
      window.cancelAnimationFrame(animationFrameId);
      lastTime = performance.now();
      drawFrame(lastTime, 0);
      if (!prefersReduced) {
        animationFrameId = window.requestAnimationFrame(tick);
      }
    };

    resize();
    drawFrame(lastTime, 0);
    if (!prefersReduced) {
      animationFrameId = window.requestAnimationFrame(tick);
    }

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <div className="cosmic-backdrop" aria-hidden="true">
      {/* Subtle diagonal Milky Way / deep-space haze */}
      <div className="milkyway-band" />

      {/* Atmospheric nebula glows */}
      <div className="nebula-layer nebula-top" />
      <div className="nebula-layer nebula-mid" />
      <div className="nebula-layer nebula-low" />

      {/* Subtle orbital arcs & constellations */}
      <svg
        className="starfield-svg"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <g className="orbital-curves">
          <ellipse cx="78" cy="22" rx="34" ry="18" transform="rotate(-18 78 22)" />
          <ellipse cx="18" cy="76" rx="38" ry="20" transform="rotate(14 18 76)" />
        </g>
        <g className="constellation-lines">
          <polyline points="10,16 17,12 24,18 29,10 35,14" />
          <polyline points="72,15 79,21 88,18 85,28" />
          <polyline points="14,68 22,74 30,70 36,78" />
          <polyline points="74,80 82,73 90,77" />
        </g>
      </svg>

      {/* Moving multi-depth starfield + subtle meteors */}
      <canvas ref={canvasRef} className="starfield-canvas" />
    </div>
  );
};
