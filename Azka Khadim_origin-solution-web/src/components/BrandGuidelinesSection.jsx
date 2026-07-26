import React, { useState } from 'react';
import { ArrowUpRight, Grid, Check, Sparkles, Eye, ShieldAlert } from 'lucide-react';

export default function BrandGuidelinesSection() {
  const [activeGridMode, setActiveGridMode] = useState(true);

  return (
    <section id="brand" className="py-20 bg-origin-dark border-t border-origin-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="text-origin-cyan text-xs font-mono tracking-widest uppercase mb-2">
              01. VISUAL IDENTITY SYSTEM
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Brand Identity &amp; Logo Construction
            </h2>
            <p className="text-slate-400 mt-2 max-w-xl text-sm leading-relaxed">
              Strictly adhering to the official OriginSOLUTION Brand Guidelines. Built on high-contrast monochrome foundations with precision geometry and upward-growth symbolism.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveGridMode(!activeGridMode)}
              className={`px-4 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-2 border transition-all ${
                activeGridMode
                  ? 'bg-origin-cyan/20 border-origin-cyan text-origin-cyan shadow-glow-cyan'
                  : 'bg-origin-card border-origin-border text-slate-400'
              }`}
            >
              <Grid className="w-4 h-4" />
              {activeGridMode ? 'Safe Spacing Grid: ON' : 'Toggle Safe Spacing Grid'}
            </button>
          </div>
        </div>

        {/* Brand Construction Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Logo Showcase Panel (with Safe Spacing 'X' Grid overlay - FR-1.2) */}
          <div className="lg:col-span-6 glass-panel rounded-2xl p-8 flex flex-col justify-between relative overflow-hidden border border-origin-border">
            
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">
                Logo Concept &amp; Construction
              </span>
              <span className="text-xs font-mono text-origin-cyan">FR-1.2 Safe Spacing Margin</span>
            </div>

            {/* Logo Render Area */}
            <div
              className={`py-16 px-8 rounded-xl border flex flex-col items-center justify-center transition-all ${
                activeGridMode ? 'safe-space-grid border-origin-cyan/40 bg-origin-black/90' : 'bg-origin-black border-origin-border'
              }`}
            >
              {/* Primary Logo Mark */}
              <div className="relative group">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl bg-origin-card border border-origin-cyan/60 flex items-center justify-center relative shadow-glow-cyan">
                    <span className="font-black text-4xl text-white">g</span>
                    <ArrowUpRight className="w-6 h-6 text-origin-cyan absolute top-2 right-2" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1">
                      <span className="font-extrabold text-3xl text-white tracking-tight">origin</span>
                      <span className="text-origin-cyan text-3xl font-extrabold">↗</span>
                    </div>
                    <div className="text-xs font-semibold tracking-[0.3em] text-origin-gray uppercase">
                      SOLUTIONS
                    </div>
                  </div>
                </div>

                {/* Safe Grid Dimensions Indicators */}
                {activeGridMode && (
                  <div className="absolute -inset-4 border border-dashed border-origin-cyan/60 pointer-events-none flex items-center justify-between px-2">
                    <span className="text-[9px] font-mono text-origin-cyan bg-origin-black px-1">X-Margin</span>
                    <span className="text-[9px] font-mono text-origin-cyan bg-origin-black px-1">Safe Space</span>
                  </div>
                )}
              </div>
            </div>

            {/* Explanation Note */}
            <p className="text-xs text-slate-300 mt-6 leading-relaxed">
              The letter <span className="text-origin-cyan font-bold">"g"</span> integrates a 45-degree upward growth arrow, symbolizing continuous innovation, scalable architecture, and forward-thinking digital strategy.
            </p>
          </div>

          {/* Color Palette & Typography Guidelines */}
          <div className="lg:col-span-6 space-y-6 flex flex-col justify-between">
            
            {/* Color Palette Cards */}
            <div className="glass-panel rounded-2xl p-6 border border-origin-border">
              <h3 className="text-sm font-mono text-slate-400 uppercase tracking-widest mb-4">
                Approved Brand Color Palette
              </h3>
              
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {/* Pure Black */}
                <div className="space-y-1.5">
                  <div className="h-16 rounded-lg bg-[#000000] border border-slate-700 flex items-end p-2">
                    <span className="text-[10px] font-mono text-white">#000000</span>
                  </div>
                  <div className="text-[11px] font-semibold text-white">Pure Black</div>
                  <div className="text-[9px] text-slate-400">Primary Dark</div>
                </div>

                {/* Pure White */}
                <div className="space-y-1.5">
                  <div className="h-16 rounded-lg bg-[#FFFFFF] flex items-end p-2">
                    <span className="text-[10px] font-mono text-black font-bold">#FFFFFF</span>
                  </div>
                  <div className="text-[11px] font-semibold text-white">Pure White</div>
                  <div className="text-[9px] text-slate-400">Primary Canvas</div>
                </div>

                {/* Steel Gray */}
                <div className="space-y-1.5">
                  <div className="h-16 rounded-lg bg-[#888888] flex items-end p-2">
                    <span className="text-[10px] font-mono text-white">#888888</span>
                  </div>
                  <div className="text-[11px] font-semibold text-white">Steel Gray</div>
                  <div className="text-[9px] text-slate-400">Neutral Border</div>
                </div>

                {/* Electric Blue */}
                <div className="space-y-1.5">
                  <div className="h-16 rounded-lg bg-[#2563EB] flex items-end p-2">
                    <span className="text-[10px] font-mono text-white">#2563EB</span>
                  </div>
                  <div className="text-[11px] font-semibold text-white">Electric Blue</div>
                  <div className="text-[9px] text-slate-400">Primary Accent</div>
                </div>

                {/* Cyan */}
                <div className="space-y-1.5">
                  <div className="h-16 rounded-lg bg-[#00C2FF] flex items-end p-2">
                    <span className="text-[10px] font-mono text-black font-bold">#00C2FF</span>
                  </div>
                  <div className="text-[11px] font-semibold text-white">Cyan Glow</div>
                  <div className="text-[9px] text-slate-400">Highlight Accent</div>
                </div>
              </div>
            </div>

            {/* Typography Spec Box */}
            <div className="glass-panel rounded-2xl p-6 border border-origin-border space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-mono text-slate-400 uppercase tracking-widest">
                  Primary Typeface
                </span>
                <span className="text-xs font-semibold text-white bg-origin-border px-2.5 py-1 rounded">
                  Montserrat / Helvetica Neue
                </span>
              </div>

              <div className="space-y-2">
                <div className="text-2xl font-black text-white tracking-tight">
                  Aa Bb Cc 0123456789
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Montserrat provides exceptional readability across digital interfaces while reinforcing visual hierarchy. High contrast black-on-white and white-on-black ensures WCAG 2.1 AAA accessibility compliance.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2 text-xs border-t border-origin-border">
                <div className="flex items-center gap-2 text-slate-300">
                  <Check className="w-4 h-4 text-origin-cyan" />
                  <span>Zero Color-Blindness Dependency</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <Check className="w-4 h-4 text-origin-cyan" />
                  <span>Vector Precision Proportions</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
