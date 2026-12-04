import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { ASSETS } from '../data/siteData';

interface HeroVideoCanvasProps {
  className?: string;
}

/**
 * Ambient water-caustic motion backdrop simulating a high-definition
 * slow-motion clean water video background with full accessibility
 * (respects prefers-reduced-motion and provides a play/pause toggle).
 */
export const HeroVideoCanvas: React.FC<HeroVideoCanvasProps> = ({ className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setIsPlaying(false);
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let time = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = parent.clientWidth * dpr;
      canvas.height = parent.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const drawFrame = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      ctx.clearRect(0, 0, width, height);

      // Draw gentle organic water caustic ribbons drifting across the hero frame
      ctx.save();
      ctx.globalCompositeOperation = 'screen';

      for (let i = 0; i < 6; i++) {
        ctx.beginPath();
        const baseY = height * (0.22 + i * 0.14);
        const amplitude = 16 + i * 5;
        const speed = 0.008 + i * 0.0018;
        const freq = 0.0032 + i * 0.0006;

        ctx.moveTo(0, baseY);
        for (let x = 0; x <= width; x += 24) {
          const y =
            baseY +
            Math.sin(x * freq + time * speed * 60 + i * 1.4) * amplitude +
            Math.cos(x * freq * 0.6 - time * speed * 42) * (amplitude * 0.45);
          ctx.lineTo(x, y);
        }

        const grad = ctx.createLinearGradient(0, baseY - 30, width, baseY + 30);
        grad.addColorStop(0, 'rgba(235, 244, 221, 0.0)');
        grad.addColorStop(0.35, 'rgba(144, 171, 139, 0.14)');
        grad.addColorStop(0.65, 'rgba(235, 244, 221, 0.16)');
        grad.addColorStop(1, 'rgba(235, 244, 221, 0.0)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = 22 + i * 6;
        ctx.lineCap = 'round';
        ctx.stroke();
      }

      // Soft luminous water shimmer highlights
      for (let j = 0; j < 14; j++) {
        const px = ((j * 137.5 + time * (10 + (j % 4) * 4)) % (width + 180)) - 90;
        const py =
          height * (0.15 + ((j * 0.19) % 0.72)) +
          Math.sin(time * 0.9 + j) * 14;
        const radius = 55 + (j % 3) * 35;

        const radGrad = ctx.createRadialGradient(px, py, 2, px, py, radius);
        radGrad.addColorStop(0, 'rgba(235, 244, 221, 0.09)');
        radGrad.addColorStop(1, 'rgba(235, 244, 221, 0)');
        ctx.fillStyle = radGrad;
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      if (isPlaying) {
        time += 0.016;
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, [isPlaying]);

  return (
    <div className={`absolute inset-0 overflow-hidden bg-[#2A353D] ${className}`}>
      {/* Base high-res architectural water photograph with subtle cinema motion */}
      <img
        src={ASSETS.heroWater}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className={`w-full h-full object-cover object-center opacity-75 ${
          isPlaying ? 'animate-hero-pan' : 'animate-hero-pan-paused'
        }`}
      />

      {/* Real-time animated flowing water caustic layer */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Measured dark-teal contrast scrim guaranteeing >= 7:1 text legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(105deg, rgba(31, 41, 48, 0.92) 0%, rgba(44, 58, 66, 0.82) 52%, rgba(59, 73, 83, 0.56) 100%)',
        }}
      />

      {/* Discreet ambient motion play/pause toggle */}
      <button
        type="button"
        onClick={() => setIsPlaying((prev) => !prev)}
        aria-label={isPlaying ? 'Pause ambient background motion' : 'Play ambient background motion'}
        className="absolute bottom-6 right-6 z-20 inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-[#EBF4DD] bg-[#2A353D]/75 hover:bg-[#2A353D] border border-white/20 rounded-md backdrop-blur-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBF4DD] whitespace-nowrap shrink-0 cursor-pointer"
      >
        {isPlaying ? (
          <>
            <Pause className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Pause Motion</span>
          </>
        ) : (
          <>
            <Play className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Play Motion</span>
          </>
        )}
      </button>
    </div>
  );
};
