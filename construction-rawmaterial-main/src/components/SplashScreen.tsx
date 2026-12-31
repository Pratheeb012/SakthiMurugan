import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SplashScreenProps {
  onComplete: () => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  decay: number;
  color: string;
  gravity: number;
}

interface FallingRod {
  x: number;
  targetY: number;
  y: number;
  vy: number;
  h: number;
  delay: number;
  landed: boolean;
}

interface FallingBrick {
  targetX: number;
  targetY: number;
  w: number;
  h: number;
  y: number;
  vy: number;
  angle: number;
  delay: number;
  landed: boolean;
  isConcrete: boolean;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [phaseLabel, setPhaseLabel] = useState('Scanning Site Blueprint...');
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 420;
    const H = 300;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    const groundY = 256;
    const bLeft = 98;
    const bWidth = 224;

    // Setup falling steel TMT rods
    const rods: FallingRod[] = [0, 1, 2, 3, 4].map((i) => ({
      x: bLeft + 14 + i * 48,
      targetY: 112,
      y: -140 - i * 25,
      vy: 0,
      h: 132,
      delay: 350 + i * 95,
      landed: false,
    }));

    // Setup 5 courses of 3D-beveled bricks & concrete blocks
    const bricks: FallingBrick[] = [];
    const rows = 5;
    const rowH = 21;
    for (let r = 0; r < rows; r++) {
      const cols = r % 2 === 0 ? 4 : 5;
      const gap = 3;
      const usableW = bWidth - 16;
      const unitW = (usableW - gap * (cols - 1)) / cols;
      for (let c = 0; c < cols; c++) {
        const bx = bLeft + 8 + c * (unitW + gap);
        const by = groundY - 14 - (r + 1) * (rowH + 2);
        const idx = r * 5 + c;
        bricks.push({
          targetX: bx,
          targetY: by,
          w: unitW,
          h: rowH,
          y: -60 - idx * 14,
          vy: 0,
          angle: (idx % 2 === 0 ? 1 : -1) * 0.14,
          delay: 1150 + idx * 65,
          landed: false,
          isConcrete: (r + c) % 3 === 0,
        });
      }
    }

    const particles: Particle[] = [];
    const spawnSparks = (x: number, y: number, count: number, color = '#FEBF03') => {
      for (let i = 0; i < count; i++) {
        const ang = -Math.PI * Math.random();
        const spd = 1.8 + Math.random() * 4.2;
        particles.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 1,
          radius: 1.5 + Math.random() * 2,
          alpha: 1,
          decay: 0.025 + Math.random() * 0.02,
          color,
          gravity: 0.18,
        });
      }
    };

    const spawnDust = (x: number, y: number, count: number) => {
      for (let i = 0; i < count; i++) {
        particles.push({
          x: x + (Math.random() - 0.5) * 20,
          y,
          vx: (Math.random() - 0.5) * 1.8,
          vy: -0.6 - Math.random() * 1.4,
          radius: 3 + Math.random() * 5,
          alpha: 0.55,
          decay: 0.015 + Math.random() * 0.012,
          color: '#CBD5E1',
          gravity: -0.01,
        });
      }
    };

    const startTime = performance.now();
    const totalDuration = 3900;
    let rafId = 0;
    let exitTimeout: number | undefined;

    const draw = (now: number) => {
      const elapsed = now - startTime;
      const pct = Math.min(100, Math.round((elapsed / totalDuration) * 100));
      setProgress(pct);

      if (pct < 20) setPhaseLabel('Pouring Concrete Foundation...');
      else if (pct < 42) setPhaseLabel('Driving Steel TMT Reinforcement...');
      else if (pct < 76) setPhaseLabel('Laying Bricks & Concrete Blocks...');
      else if (pct < 95) setPhaseLabel('Finishing Architectural Facade...');
      else setPhaseLabel('Built to Endure');

      ctx.clearRect(0, 0, W, H);

      // 1. Blueprint Laser Scan & Ground Line
      ctx.strokeStyle = 'rgba(254, 191, 3, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(24, groundY);
      ctx.lineTo(W - 24, groundY);
      ctx.stroke();
      ctx.setLineDash([]);

      // 2. Foundation Concrete Slab (expands smoothly 0 -> 450ms)
      const slabT = Math.min(1, elapsed / 420);
      const easeSlab = 1 - Math.pow(1 - slabT, 3);
      const slabW = (bWidth + 24) * easeSlab;
      const slabX = W / 2 - slabW / 2;
      if (slabW > 2) {
        const grad = ctx.createLinearGradient(0, groundY - 14, 0, groundY);
        grad.addColorStop(0, '#64748B');
        grad.addColorStop(1, '#334155');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.roundRect(slabX, groundY - 14, slabW, 14, 3);
        ctx.fill();
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // 3. Cement Pour Stream (550ms -> 1350ms)
      if (elapsed > 550 && elapsed < 1450) {
        const pourProgress = (elapsed - 550) / 900;
        const streamTop = 28;
        const streamBot = groundY - 14;
        const curBot =
          pourProgress < 0.25
            ? streamTop + (streamBot - streamTop) * (pourProgress / 0.25)
            : streamBot;
        const streamAlpha = pourProgress > 0.8 ? 1 - (pourProgress - 0.8) / 0.2 : 1;

        const cGrad = ctx.createLinearGradient(0, streamTop, 0, curBot);
        cGrad.addColorStop(0, `rgba(226, 232, 240, ${streamAlpha * 0.9})`);
        cGrad.addColorStop(1, `rgba(100, 116, 139, ${streamAlpha * 0.95})`);
        ctx.fillStyle = cGrad;
        ctx.beginPath();
        ctx.roundRect(W / 2 - 5, streamTop, 10, curBot - streamTop, 5);
        ctx.fill();

        if (pourProgress >= 0.25 && pourProgress < 0.82 && Math.random() < 0.45) {
          spawnDust(W / 2 + (Math.random() - 0.5) * 40, groundY - 16, 1);
        }
      }

      // 4. Falling Steel TMT Rods with Gravity, Bounce & Sparks
      rods.forEach((rod) => {
        if (elapsed < rod.delay) return;
        if (!rod.landed) {
          rod.vy += 1.45; // gravity
          rod.y += rod.vy;
          if (rod.y >= rod.targetY) {
            rod.y = rod.targetY;
            if (Math.abs(rod.vy) > 4) {
              rod.vy = -rod.vy * 0.28;
              spawnSparks(rod.x + 2.5, groundY - 14, 10, '#FEBF03');
            } else {
              rod.vy = 0;
              rod.landed = true;
            }
          }
        }

        // Draw 3D metallic rebar rod
        const rGrad = ctx.createLinearGradient(rod.x, 0, rod.x + 5, 0);
        rGrad.addColorStop(0, '#475569');
        rGrad.addColorStop(0.45, '#F1F5F9');
        rGrad.addColorStop(1, '#334155');
        ctx.fillStyle = rGrad;
        ctx.fillRect(rod.x, rod.y, 5, rod.h);

        // Rebar ribs
        ctx.strokeStyle = 'rgba(255,255,255,0.45)';
        ctx.lineWidth = 1;
        for (let ry = rod.y + 8; ry < rod.y + rod.h - 4; ry += 9) {
          ctx.beginPath();
          ctx.moveTo(rod.x - 1, ry);
          ctx.lineTo(rod.x + 6, ry + 2);
          ctx.stroke();
        }
      });

      // 5. Falling 3D-Beveled Bricks & Concrete Blocks
      bricks.forEach((b) => {
        if (elapsed < b.delay) return;
        if (!b.landed) {
          b.vy += 1.55;
          b.y += b.vy;
          b.angle *= 0.86;
          if (b.y >= b.targetY) {
            b.y = b.targetY;
            if (Math.abs(b.vy) > 5) {
              b.vy = -b.vy * 0.2;
              spawnDust(b.targetX + b.w / 2, b.targetY + b.h, 3);
            } else {
              b.vy = 0;
              b.angle = 0;
              b.landed = true;
            }
          }
        }

        ctx.save();
        ctx.translate(b.targetX + b.w / 2, b.y + b.h / 2);
        ctx.rotate(b.angle);

        const x0 = -b.w / 2;
        const y0 = -b.h / 2;

        // Main brick/block face
        const bGrad = ctx.createLinearGradient(x0, y0, x0, y0 + b.h);
        if (b.isConcrete) {
          bGrad.addColorStop(0, '#CBD5E1');
          bGrad.addColorStop(1, '#64748B');
        } else {
          bGrad.addColorStop(0, '#D95338');
          bGrad.addColorStop(1, '#8F2D19');
        }
        ctx.fillStyle = bGrad;
        ctx.beginPath();
        ctx.roundRect(x0, y0, b.w, b.h, 2);
        ctx.fill();

        // Top highlight bevel
        ctx.fillStyle = 'rgba(255,255,255,0.22)';
        ctx.fillRect(x0 + 2, y0 + 1.5, b.w - 4, 2.5);

        // Dark mortar edge
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.55)';
        ctx.lineWidth = 1;
        ctx.strokeRect(x0, y0, b.w, b.h);

        ctx.restore();
      });

      // 6. Architectural Windows, Entrance & Roof Crown (after 2750ms)
      if (elapsed > 2750) {
        const winT = Math.min(1, (elapsed - 2750) / 450);

        // Glowing windows
        const winCoords = [
          { x: bLeft + 26, y: 146 },
          { x: bLeft + 96, y: 146 },
          { x: bLeft + 166, y: 146 },
          { x: bLeft + 26, y: 192 },
          { x: bLeft + 166, y: 192 },
        ];
        winCoords.forEach((wc) => {
          ctx.save();
          ctx.globalAlpha = winT;
          ctx.shadowColor = '#FEBF03';
          ctx.shadowBlur = 14 * winT;
          ctx.fillStyle = '#FEBF03';
          ctx.beginPath();
          ctx.roundRect(wc.x, wc.y, 30, 22, 3);
          ctx.fill();
          ctx.strokeStyle = '#050C1B';
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.restore();
        });

        // Main Entrance Arch
        ctx.save();
        ctx.globalAlpha = winT;
        ctx.fillStyle = '#0B1D42';
        ctx.strokeStyle = '#FEBF03';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(W / 2 - 17, groundY - 52, 34, 38, [4, 4, 0, 0]);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // Roof Slab & Pitched Crown dropping in
        const roofT = Math.min(1, (elapsed - 2750) / 500);
        const roofEase = 1 - Math.pow(1 - roofT, 3);
        const roofY = -40 + (116 + 40) * roofEase;

        ctx.save();
        ctx.globalAlpha = roofT;
        // Golden cornice
        const rGrad = ctx.createLinearGradient(bLeft - 8, 0, bLeft + bWidth + 8, 0);
        rGrad.addColorStop(0, '#D4A017');
        rGrad.addColorStop(0.5, '#FEBF03');
        rGrad.addColorStop(1, '#D4A017');
        ctx.fillStyle = rGrad;
        ctx.beginPath();
        ctx.roundRect(bLeft - 8, roofY, bWidth + 16, 11, 2);
        ctx.fill();

        // Gable roof
        ctx.fillStyle = '#1849C6';
        ctx.strokeStyle = '#FEBF03';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(bLeft + 8, roofY);
        ctx.lineTo(W / 2, roofY - 40);
        ctx.lineTo(bLeft + bWidth - 8, roofY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // 7. Update & Draw Sparks + Dust Particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;
        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (elapsed < totalDuration) {
        rafId = requestAnimationFrame(draw);
      } else {
        setExiting(true);
        exitTimeout = window.setTimeout(onComplete, 550);
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      if (exitTimeout) clearTimeout(exitTimeout);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setExiting(true);
    window.setTimeout(onComplete, 320);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
        animate={
          exiting
            ? {
                opacity: 0,
                scale: 1.04,
                clipPath: 'inset(0% 0% 100% 0%)',
                filter: 'blur(6px)',
              }
            : { opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)', filter: 'blur(0px)' }
        }
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-[100] bg-[#050C1B] text-white flex flex-col items-center justify-center overflow-hidden select-none"
      >
        {/* Blueprint Grid */}
        <div
          className="absolute inset-0 opacity-25 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(254, 191, 3, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(254, 191, 3, 0.14) 1px, transparent 1px)',
            backgroundSize: '38px 38px',
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(24,73,198,0.32)_0%,rgba(5,12,27,0.96)_70%)] pointer-events-none" />

        {/* Skip Intro Button */}
        <button
          onClick={handleSkip}
          className="absolute top-6 right-6 sm:right-10 z-20 px-4 py-1.5 rounded-full border border-white/20 bg-white/5 hover:bg-brand-yellow hover:text-brand-navy text-[11px] font-bold uppercase tracking-widest text-slate-200 transition"
        >
          Skip Intro &rarr;
        </button>

        {/* 60fps Canvas Physics Construction Stage */}
        <div className="relative z-10 flex flex-col items-center max-w-lg w-full px-4">
          <canvas
            ref={canvasRef}
            className="w-full max-w-[420px] h-auto drop-shadow-[0_24px_40px_rgba(0,0,0,0.65)]"
          />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="text-center mt-2 space-y-2.5 w-full"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-brand-yellow/35 text-[10px] font-bold uppercase tracking-[0.25em] text-brand-yellow">
              Since 2005 &bull; Quality Construction Supply
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Sakthi <span className="text-brand-yellow italic">Murugan</span>
            </h1>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-300">{phaseLabel}</p>

            {/* Progress Bar */}
            <div className="w-64 mx-auto pt-1">
              <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-brand-yellow via-amber-200 to-brand-yellow rounded-full transition-all duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] font-mono text-slate-400 mt-1.5">
                <span>CONSTRUCTING</span>
                <span className="text-brand-yellow font-bold">{progress}%</span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
