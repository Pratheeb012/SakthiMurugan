import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Layers, CheckCircle2, Calculator, Play, Pause, RotateCcw } from 'lucide-react';

interface LayerInfo {
  id: string;
  step: number;
  tag: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  materials: string[];
  spec: string;
  productSlug: string;
}

const STRUCTURE_LAYERS: LayerInfo[] = [
  {
    id: 'foundation',
    step: 1,
    tag: '01 / SUBSTRUCTURE',
    shortLabel: 'Foundation',
    title: 'Foundation, Footing & RCC Rings',
    subtitle: 'Heavy-duty concrete base engineered to carry structural loads without settlement.',
    materials: ['OPC / PPC Grade Cement', '20mm & 40mm Granite Jelly', 'Washed M-Sand', 'Precast RCC Rings'],
    spec: 'High compressive strength (M20–M30 concrete mix)',
    productSlug: 'cement',
  },
  {
    id: 'steel',
    step: 2,
    tag: '02 / SKELETON',
    shortLabel: 'Steel Frame',
    title: 'TMT Steel Reinforcement Frame',
    subtitle: 'Ductile, ribbed TMT steel bars forming the seismic-resistant column & beam skeleton.',
    materials: ['Fe-500D / Fe-550D TMT Rods (6mm–20mm)', 'Binding Wire & Stirrups'],
    spec: 'Superior bendability & high tensile elongation',
    productSlug: 'steel',
  },
  {
    id: 'masonry',
    step: 3,
    tag: '03 / ENVELOPE',
    shortLabel: 'Brick & Block Walls',
    title: 'Solid Concrete & AAC Block Walls',
    subtitle: 'Precision-molded masonry units for fast, plumb walls with thermal & acoustic insulation.',
    materials: ['4", 6", 8" Solid Concrete Blocks', 'Lightweight AAC Blocks', 'Paver & Compound Slabs'],
    spec: 'Uniform edges reduce mortar wastage up to 25%',
    productSlug: 'solid-blocks',
  },
  {
    id: 'plaster',
    step: 4,
    tag: '04 / FINISH',
    shortLabel: 'Plaster & Finish',
    title: 'Plastering, Roof Slab & Compound Wall',
    subtitle: 'Silky B-Sand plastering, smooth concrete screeds, and durable precast compound walls.',
    materials: ['Fine Plastering B-Sand', '6mm / 12mm Jelly Chips', 'Precast Compound Wall Slabs'],
    spec: 'Zero silt impurities for crack-free wall finishes',
    productSlug: 'b-sand',
  },
];

const MASONRY_BLOCKS = [
  // Row 1
  { x: 96, y: 202, w: 36, h: 14, c: '#C84B31', d: 0.04 },
  { x: 136, y: 202, w: 36, h: 14, c: '#9E3620', d: 0.08 },
  { x: 188, y: 202, w: 36, h: 14, c: '#C84B31', d: 0.12 },
  { x: 228, y: 202, w: 36, h: 14, c: '#9E3620', d: 0.16 },
  // Row 2
  { x: 96, y: 184, w: 28, h: 14, c: '#9E3620', d: 0.20 },
  { x: 128, y: 184, w: 44, h: 14, c: '#C84B31', d: 0.24 },
  { x: 188, y: 184, w: 44, h: 14, c: '#9E3620', d: 0.28 },
  { x: 236, y: 184, w: 28, h: 14, c: '#C84B31', d: 0.32 },
  // Row 3
  { x: 96, y: 166, w: 36, h: 14, c: '#C84B31', d: 0.36 },
  { x: 136, y: 166, w: 36, h: 14, c: '#9E3620', d: 0.40 },
  { x: 188, y: 166, w: 36, h: 14, c: '#C84B31', d: 0.44 },
  { x: 228, y: 166, w: 36, h: 14, c: '#9E3620', d: 0.48 },
  // Upper floor
  { x: 96, y: 126, w: 36, h: 16, c: '#C84B31', d: 0.52 },
  { x: 136, y: 126, w: 36, h: 16, c: '#9E3620', d: 0.56 },
  { x: 188, y: 126, w: 36, h: 16, c: '#C84B31', d: 0.60 },
  { x: 228, y: 126, w: 36, h: 16, c: '#9E3620', d: 0.64 },
  { x: 96, y: 106, w: 36, h: 16, c: '#9E3620', d: 0.68 },
  { x: 136, y: 106, w: 36, h: 16, c: '#C84B31', d: 0.72 },
  { x: 188, y: 106, w: 36, h: 16, c: '#9E3620', d: 0.76 },
  { x: 228, y: 106, w: 36, h: 16, c: '#C84B31', d: 0.80 },
];

export const BuildingExplorer: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('masonry');
  const [autoPlay, setAutoPlay] = useState<boolean>(true);
  const [animCycle, setAnimCycle] = useState<number>(0);

  const active = STRUCTURE_LAYERS.find((l) => l.id === activeId) || STRUCTURE_LAYERS[0];
  const currentStep = active.step;

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setActiveId((prev) => {
        const idx = STRUCTURE_LAYERS.findIndex((l) => l.id === prev);
        return STRUCTURE_LAYERS[(idx + 1) % STRUCTURE_LAYERS.length].id;
      });
    }, 3400);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const selectLayer = (id: string) => {
    setAutoPlay(false);
    setActiveId(id);
    setAnimCycle((c) => c + 1);
  };

  return (
    <section className="py-20 bg-[#081329] text-white relative overflow-hidden">
      {/* Blueprint grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-35 pointer-events-none" />
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-brand-blue/30 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-yellow">
              <Layers className="w-4 h-4" /> Animated Construction Blueprint
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-2">
              Watch Your Structure <span className="text-brand-yellow italic">Come Alive</span>
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setAutoPlay((p) => !p)}
              className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 transition"
            >
              {autoPlay ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-brand-yellow" /> Pause Auto-Build
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-brand-yellow" /> Auto-Build
                </>
              )}
            </button>
            <button
              onClick={() => {
                setActiveId('foundation');
                setAutoPlay(true);
                setAnimCycle((c) => c + 1);
              }}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-brand-yellow transition"
              title="Restart Build Sequence"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Animated Construction SVG Stage */}
          <div className="lg:col-span-6 bg-[#050C1B] border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
            {/* Subtle crane cable & blueprint corner markers */}
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-2">
              <span>STAGE 0{currentStep} / 04</span>
              <span className="text-brand-yellow font-bold">{active.shortLabel}</span>
            </div>

            <svg key={animCycle} viewBox="0 0 360 270" className="w-full h-auto overflow-visible">
              <defs>
                <linearGradient id="rebarMetal" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#64748B" />
                  <stop offset="50%" stopColor="#F1F5F9" />
                  <stop offset="100%" stopColor="#475569" />
                </linearGradient>
                <linearGradient id="plasterWall" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F8FAFC" />
                  <stop offset="100%" stopColor="#CBD5E1" />
                </linearGradient>
              </defs>

              {/* Ground Line */}
              <line x1="16" y1="240" x2="344" y2="240" stroke="#FEBF03" strokeOpacity="0.45" strokeDasharray="4 4" />

              {/* STAGE 1: Foundation Slab & Aggregate Base */}
              <motion.g
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                style={{ transformOrigin: '180px 230px' }}
              >
                <rect
                  x="68"
                  y="222"
                  width="224"
                  height="18"
                  rx="3"
                  fill="#475569"
                  stroke={currentStep === 1 ? '#FEBF03' : '#64748B'}
                  strokeWidth={currentStep === 1 ? '2' : '1'}
                />
                {/* Foundation aggregate texture dots */}
                {[90, 120, 150, 180, 210, 240, 270].map((cx, i) => (
                  <motion.circle
                    key={cx}
                    cx={cx}
                    cy={231}
                    r="2.2"
                    fill="#94A3B8"
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 0.9 }}
                    transition={{ delay: 0.15 + i * 0.04 }}
                  />
                ))}
              </motion.g>

              {/* STAGE 2: Falling Steel TMT Columns & Tie Beams */}
              {currentStep >= 2 && (
                <g>
                  {[86, 176, 268].map((x, idx) => (
                    <motion.g
                      key={`col-${x}`}
                      initial={{ y: -140, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{
                        type: 'spring',
                        stiffness: 220,
                        damping: 18,
                        delay: idx * 0.09,
                      }}
                    >
                      <rect
                        x={x}
                        y="90"
                        width="7"
                        height="132"
                        rx="2"
                        fill="url(#rebarMetal)"
                        stroke={currentStep === 2 ? '#FEBF03' : 'none'}
                        strokeWidth="1"
                      />
                    </motion.g>
                  ))}
                  {/* Tie Beams */}
                  {[148, 90].map((y, idx) => (
                    <motion.rect
                      key={`beam-${y}`}
                      x="82"
                      y={y}
                      width="197"
                      height="7"
                      rx="2"
                      fill="url(#rebarMetal)"
                      stroke={currentStep === 2 ? '#FEBF03' : 'none'}
                      strokeWidth="1"
                      initial={{ scaleX: 0, opacity: 0 }}
                      animate={{ scaleX: 1, opacity: 1 }}
                      transition={{ duration: 0.4, delay: 0.25 + idx * 0.1 }}
                      style={{ transformOrigin: '180px 120px' }}
                    />
                  ))}
                </g>
              )}

              {/* STAGE 3: Falling Bricks & Concrete Blocks */}
              {currentStep >= 3 && (
                <g>
                  {MASONRY_BLOCKS.map((b, i) => (
                    <motion.rect
                      key={`brick-${i}`}
                      x={b.x}
                      y={b.y}
                      width={b.w}
                      height={b.h}
                      rx="1.5"
                      fill={b.c}
                      stroke="#0F172A"
                      strokeOpacity="0.4"
                      strokeWidth="0.8"
                      initial={{ y: -160, opacity: 0 }}
                      animate={{ y: 0, opacity: currentStep === 4 ? 0.35 : 1 }}
                      transition={{
                        type: 'spring',
                        stiffness: 260,
                        damping: 20,
                        delay: b.d * 0.7,
                      }}
                    />
                  ))}
                </g>
              )}

              {/* STAGE 4: Plaster Finish, Glowing Windows, Roof & Compound Walls */}
              {currentStep === 4 && (
                <g>
                  {/* Smooth Plaster Overlay */}
                  <motion.rect
                    x="93"
                    y="98"
                    width="174"
                    height="124"
                    rx="2"
                    fill="url(#plasterWall)"
                    fillOpacity="0.88"
                    initial={{ scaleY: 0, opacity: 0 }}
                    animate={{ scaleY: 1, opacity: 0.88 }}
                    transition={{ duration: 0.55 }}
                    style={{ transformOrigin: '180px 222px' }}
                  />
                  {/* Warm Glowing Windows */}
                  {[
                    { x: 108, y: 112 },
                    { x: 222, y: 112 },
                    { x: 108, y: 168 },
                    { x: 222, y: 168 },
                  ].map((w, i) => (
                    <motion.rect
                      key={`win-${i}`}
                      x={w.x}
                      y={w.y}
                      width="30"
                      height="24"
                      rx="3"
                      fill="#FEBF03"
                      stroke="#0F172A"
                      strokeWidth="2"
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.35 + i * 0.08 }}
                    />
                  ))}
                  {/* Main Entrance Arch */}
                  <motion.rect
                    x="164"
                    y="174"
                    width="32"
                    height="48"
                    rx="3"
                    fill="#0B2D86"
                    stroke="#FEBF03"
                    strokeWidth="2"
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ delay: 0.45, duration: 0.35 }}
                    style={{ transformOrigin: '180px 222px' }}
                  />
                  {/* Architectural Roof Cornice */}
                  <motion.g
                    initial={{ y: -70, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 210, damping: 18, delay: 0.3 }}
                  >
                    <rect x="78" y="84" width="204" height="10" rx="2" fill="#FEBF03" />
                    <polygon
                      points="74,84 180,44 286,84"
                      fill="#1849C6"
                      stroke="#FEBF03"
                      strokeWidth="2"
                    />
                  </motion.g>
                  {/* Precast Compound Wall Flanks */}
                  {[
                    { x: 24, y: 196 },
                    { x: 306, y: 196 },
                  ].map((cw, i) => (
                    <motion.rect
                      key={`cw-${i}`}
                      x={cw.x}
                      y={cw.y}
                      width="30"
                      height="44"
                      rx="2"
                      fill="#94A3B8"
                      stroke="#FEBF03"
                      strokeWidth="1.5"
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ delay: 0.55 + i * 0.1, duration: 0.35 }}
                      style={{ transformOrigin: `${cw.x + 15}px 240px` }}
                    />
                  ))}
                </g>
              )}
            </svg>

            {/* Stage Selector Pills */}
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {STRUCTURE_LAYERS.map((layer) => (
                <button
                  key={layer.id}
                  onClick={() => selectLayer(layer.id)}
                  className={`relative px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider transition ${
                    activeId === layer.id
                      ? 'text-brand-navy'
                      : 'bg-white/10 text-slate-300 hover:bg-white/20'
                  }`}
                >
                  {activeId === layer.id && (
                    <motion.span
                      layoutId="explorer-stage-pill"
                      className="absolute inset-0 rounded-full bg-brand-yellow shadow-yellow"
                      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                    />
                  )}
                  <span className="relative z-10">{layer.shortLabel}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Details Panel */}
          <div className="lg:col-span-6 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {STRUCTURE_LAYERS.map((layer) => (
                <button
                  key={layer.id}
                  onClick={() => selectLayer(layer.id)}
                  className={`p-3 rounded-xl border text-left transition ${
                    activeId === layer.id
                      ? 'bg-brand-blue border-brand-yellow shadow-lg'
                      : 'bg-white/5 border-white/10 hover:bg-white/10'
                  }`}
                >
                  <div className="text-[10px] font-bold text-brand-yellow tracking-wider">
                    {layer.tag.split('/')[0]}
                  </div>
                  <div className="text-xs font-bold text-white mt-0.5 line-clamp-1">
                    {layer.shortLabel}
                  </div>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="bg-white/5 border border-white/15 rounded-2xl p-6 sm:p-8 space-y-5"
              >
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-brand-yellow">
                    {active.tag}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
                    {active.title}
                  </h3>
                  <p className="text-sm text-slate-300 mt-2 leading-relaxed">{active.subtitle}</p>
                </div>

                <div className="space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Recommended Sakthi Murugan Materials
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {active.materials.map((mat) => (
                      <div
                        key={mat}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-xs font-semibold text-slate-100"
                      >
                        <CheckCircle2 className="w-4 h-4 text-brand-yellow shrink-0" />
                        <span>{mat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-brand-blue/40 border border-brand-yellow/30 text-xs text-amber-100">
                  <strong className="text-brand-yellow uppercase tracking-wider mr-2">
                    Engineering Spec:
                  </strong>
                  {active.spec}
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <Link
                    to={`/products/${active.productSlug}`}
                    className="btn-shine px-5 py-3 rounded-lg bg-brand-yellow hover:bg-brand-yellow-hover text-brand-navy font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-yellow transition"
                  >
                    Explore Material <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/resources"
                    className="px-5 py-3 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition"
                  >
                    <Calculator className="w-4 h-4 text-brand-yellow" /> Estimate Quantity
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
