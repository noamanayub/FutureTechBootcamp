import React from 'react';
import { ArrowRight, ShieldCheck, Zap, Layers, Cpu, CheckCircle2, Play } from 'lucide-react';

export default function Hero({ onExploreSRS }) {
  return (
    <section className="relative overflow-hidden pt-12 pb-24 lg:pt-20 lg:pb-32 bg-hero-gradient">
      {/* Dynamic Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-origin-cyan/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute top-1/3 right-10 w-[400px] h-[250px] bg-origin-electric/10 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Tagline Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-origin-card border border-origin-cyan/30 text-origin-cyan text-xs font-semibold uppercase tracking-widest mb-6 animate-pulse-glow">
          <span className="w-2 h-2 rounded-full bg-origin-cyan"></span>
          Software Requirements Specification Compliant (SRS-OS-2026)
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Core Pitch */}
          <div className="lg:col-span-7 space-y-8">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
              Build smarter <br />
              <span className="text-gradient-full">digital experience.</span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed max-w-2xl">
              OriginSOLUTION delivers high-availability digital agency platforms, WCAG 2.1 AAA high-contrast UI/UX design systems, and real-time vector asset management engineered for enterprise scale.
            </p>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-3 gap-4 pt-2 border-y border-origin-border py-4">
              <div>
                <div className="text-2xl lg:text-3xl font-extrabold text-white flex items-baseline">
                  &lt;800<span className="text-xs text-origin-cyan font-semibold ml-0.5">ms</span>
                </div>
                <div className="text-xs text-slate-400 font-medium">Dashboard Latency</div>
              </div>
              <div>
                <div className="text-2xl lg:text-3xl font-extrabold text-white flex items-baseline">
                  99.9<span className="text-xs text-origin-cyan font-semibold ml-0.5">%</span>
                </div>
                <div className="text-xs text-slate-400 font-medium">Uptime SLA</div>
              </div>
              <div>
                <div className="text-2xl lg:text-3xl font-extrabold text-white flex items-baseline">
                  500<span className="text-xs text-origin-cyan font-semibold ml-0.5">+</span>
                </div>
                <div className="text-xs text-slate-400 font-medium">Active Sessions</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={onExploreSRS}
                className="px-6 py-3.5 rounded-xl bg-origin-cyan hover:bg-cyan-400 text-origin-black font-extrabold text-sm uppercase tracking-wider flex items-center gap-2 transition-all shadow-glow-cyan transform hover:-translate-y-0.5"
              >
                Explore SRS Platform
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#contact"
                className="px-6 py-3.5 rounded-xl bg-origin-card hover:bg-origin-border border border-origin-border text-white font-bold text-sm uppercase tracking-wider flex items-center gap-2 transition-all"
              >
                Schedule Discovery
              </a>
            </div>

            {/* Micro Specs List */}
            <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400 font-medium pt-2">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-origin-cyan" />
                Monochrome UI Guidelines
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-origin-cyan" />
                OAuth 2.0 / JWT Auth
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-origin-cyan" />
                TLS 1.3 / AES-256
              </span>
            </div>
          </div>

          {/* Right Column - Interactive System Architecture Card Preview */}
          <div className="lg:col-span-5 relative">
            <div className="glass-panel rounded-2xl p-6 shadow-2xl relative z-10 border border-origin-border">
              
              {/* Card Header */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-origin-border">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <span className="text-[11px] font-mono text-origin-cyan bg-origin-cyan/10 px-2 py-0.5 rounded border border-origin-cyan/20">
                  v1.0-SRS-BASELINE
                </span>
              </div>

              {/* Card Content - Realtime Micro Dashboard */}
              <div className="space-y-4 font-mono text-xs">
                
                {/* Brandmark Box with Upward Arrow */}
                <div className="bg-origin-dark p-4 rounded-xl border border-origin-border flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-origin-cyan/20 border border-origin-cyan flex items-center justify-center font-bold text-origin-cyan text-lg">
                      g↗
                    </div>
                    <div>
                      <div className="text-white font-bold">origin-vector-engine</div>
                      <div className="text-slate-500 text-[10px]">Grid Margins: Safe 'X' Grid (FR-1.2)</div>
                    </div>
                  </div>
                  <span className="px-2 py-1 bg-emerald-500/20 text-emerald-400 rounded text-[10px] font-semibold border border-emerald-500/30">
                    VALIDATED
                  </span>
                </div>

                {/* Progress Bar Simulation */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-slate-300">Website Dev & Design System</span>
                    <span className="text-origin-cyan font-bold">92%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-origin-dark overflow-hidden p-0.5 border border-origin-border">
                    <div className="h-full bg-gradient-to-r from-origin-cyan to-origin-electric rounded-full w-[92%] transition-all duration-1000"></div>
                  </div>
                </div>

                {/* Simulated Terminal Output */}
                <div className="bg-black/90 p-3 rounded-lg border border-slate-800 text-[11px] text-slate-300 space-y-1 leading-relaxed">
                  <div className="text-slate-500">&gt; EXECUTE ExportDocument(project_id: 884)</div>
                  <div className="text-emerald-400">&gt; APPLY Monochrome_CSS_StyleSheet [WCAG AAA]</div>
                  <div className="text-origin-cyan">&gt; COMPILE PDF_Stream (Response: 420ms)</div>
                  <div className="text-white font-semibold flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-ping"></span>
                    STATUS: 200 OK — SLA Met
                  </div>
                </div>

              </div>

              {/* Decorative Pill */}
              <div className="mt-4 pt-4 border-t border-origin-border flex items-center justify-between text-slate-400 text-xs">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-origin-cyan" />
                  ISO/IEC 27001
                </span>
                <span className="flex items-center gap-1.5">
                  <Cpu className="w-4 h-4 text-origin-electric" />
                  Microservices Architecture
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
