import React from 'react';
import { ArrowUpRight, Shield, CheckCircle, Cpu, Lock } from 'lucide-react';

export default function Footer({ onOpenAuth }) {
  return (
    <footer className="bg-origin-black text-slate-400 border-t border-origin-border pt-16 pb-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-12 border-b border-origin-border">
          
          {/* Col 1: Brand Info */}
          <div className="col-span-2 space-y-4">
            <a href="#" className="flex items-center gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-origin-card border border-origin-cyan/40">
                <span className="font-extrabold text-xl text-white">g</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-origin-cyan" />
              </div>
              <div className="flex items-center gap-1">
                <span className="font-extrabold text-lg text-white tracking-tight">origin</span>
                <span className="text-origin-cyan font-bold text-lg">↗</span>
                <span className="text-[10px] tracking-[0.2em] font-semibold text-origin-gray uppercase ml-1">
                  SOLUTIONS
                </span>
              </div>
            </a>

            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              OriginSOLUTION is an enterprise digital agency engineering high-performance web applications, WCAG 2.1 AAA high-contrast design systems, and brand asset rendering infrastructure.
            </p>

            {/* System Operational Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-origin-card border border-origin-border text-xs text-slate-300 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>Platform Status: All Systems Operational (99.9% SLA)</span>
            </div>
          </div>

          {/* Col 2: Services */}
          <div className="space-y-3">
            <div className="text-xs font-mono text-white font-bold uppercase tracking-wider">Services</div>
            <ul className="space-y-2 text-xs">
              <li><a href="#services" className="hover:text-origin-cyan transition-colors">Web Development</a></li>
              <li><a href="#services" className="hover:text-origin-cyan transition-colors">UI/UX Design System</a></li>
              <li><a href="#brand" className="hover:text-origin-cyan transition-colors">Brand Vector Engine</a></li>
              <li><a href="#services" className="hover:text-origin-cyan transition-colors">Digital Strategy</a></li>
            </ul>
          </div>

          {/* Col 3: SRS Platform */}
          <div className="space-y-3">
            <div className="text-xs font-mono text-white font-bold uppercase tracking-wider">SRS Modules</div>
            <ul className="space-y-2 text-xs">
              <li><a href="#srs-platform" className="hover:text-origin-cyan transition-colors">Asset Management Engine</a></li>
              <li><a href="#srs-platform" className="hover:text-origin-cyan transition-colors">Execution Dashboard</a></li>
              <li><a href="#srs-platform" className="hover:text-origin-cyan transition-colors">PDF Spec Exporter</a></li>
              <li><button onClick={onOpenAuth} className="hover:text-origin-cyan transition-colors text-left">Client Auth Portal</button></li>
            </ul>
          </div>

          {/* Col 4: Compliance */}
          <div className="space-y-3">
            <div className="text-xs font-mono text-white font-bold uppercase tracking-wider">Compliance</div>
            <div className="space-y-2 text-[11px] font-mono">
              <div className="flex items-center gap-1.5 text-slate-300">
                <Shield className="w-3.5 h-3.5 text-origin-cyan" />
                <span>IEEE 830-1998 SRS</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-300">
                <Lock className="w-3.5 h-3.5 text-origin-cyan" />
                <span>ISO/IEC 27001</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-300">
                <CheckCircle className="w-3.5 h-3.5 text-origin-cyan" />
                <span>WCAG 2.1 AAA</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div>
            &copy; 2026 OriginSOLUTION. All rights reserved. Build smarter digital experience.
          </div>
          <div className="flex items-center gap-6">
            <a href="https://www.originsolution.com" target="_blank" rel="noreferrer" className="hover:text-origin-cyan transition-colors">
              www.originsolution.com
            </a>
            <span>SRS-OS-2026-V1.0 Baseline Approved</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
