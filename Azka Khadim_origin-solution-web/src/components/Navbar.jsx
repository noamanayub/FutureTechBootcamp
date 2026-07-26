import React, { useState } from 'react';
import { Shield, Grid, Sun, Moon, Lock, ArrowUpRight, Menu, X } from 'lucide-react';

export default function Navbar({ isGridActive, setIsGridActive, onOpenAuth }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);

  const toggleTheme = () => {
    setIsDark(!isDark);
    if (isDark) {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-origin-dark/80 backdrop-blur-md border-b border-origin-border transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brandmark: origin↗ SOLUTIONS */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-origin-card border border-origin-cyan/40 group-hover:border-origin-cyan transition-colors">
              <span className="font-extrabold text-2xl text-white tracking-tighter">g</span>
              <ArrowUpRight className="w-4 h-4 text-origin-cyan absolute top-1 right-1 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1">
                <span className="font-bold text-xl tracking-tight text-white">origin</span>
                <span className="text-origin-cyan font-bold text-lg">↗</span>
              </div>
              <span className="text-[10px] tracking-[0.25em] font-semibold text-origin-gray uppercase -mt-1">
                SOLUTIONS
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-sm font-medium text-slate-300 hover:text-origin-cyan transition-colors">
              Services
            </a>
            <a href="#brand" className="text-sm font-medium text-slate-300 hover:text-origin-cyan transition-colors">
              Brand System
            </a>
            <a href="#srs-platform" className="text-sm font-medium text-slate-300 hover:text-origin-cyan transition-colors flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-origin-cyan animate-ping"></span>
              SRS Platform
            </a>
            <a href="#portfolio" className="text-sm font-medium text-slate-300 hover:text-origin-cyan transition-colors">
              Portfolio
            </a>
            <a href="#contact" className="text-sm font-medium text-slate-300 hover:text-origin-cyan transition-colors">
              Contact
            </a>
          </nav>

          {/* Action Controls & Auth Portal */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Grid Overlay Toggle (FR-1.2) */}
            <button
              onClick={() => setIsGridActive(!isGridActive)}
              className={`p-2 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-all ${
                isGridActive
                  ? 'bg-origin-cyan/20 border-origin-cyan text-origin-cyan shadow-glow-cyan'
                  : 'bg-origin-card border-origin-border text-slate-400 hover:text-white'
              }`}
              title="Toggle SRS Safe Space Grid Overlay (FR-1.2)"
            >
              <Grid className="w-4 h-4" />
              <span>{isGridActive ? 'Grid ON' : 'Grid Overlay'}</span>
            </button>

            {/* Dark/Light Theme Switcher (FR-1.3) */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-origin-card border border-origin-border text-slate-400 hover:text-white transition-colors"
              title="Toggle High-Contrast Theme (FR-1.3)"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-origin-cyan" />}
            </button>

            {/* Client Portal SSO Login */}
            <button
              onClick={onOpenAuth}
              className="px-4 py-2 rounded-lg bg-origin-electric hover:bg-blue-600 text-white font-medium text-xs tracking-wider uppercase flex items-center gap-2 transition-all shadow-glow-electric"
            >
              <Lock className="w-3.5 h-3.5" />
              Client Portal
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={() => setIsGridActive(!isGridActive)}
              className={`p-2 rounded-lg border ${
                isGridActive ? 'border-origin-cyan text-origin-cyan' : 'border-origin-border text-slate-400'
              }`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-origin-card border border-origin-border text-slate-300"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-origin-card border-b border-origin-border px-4 pt-2 pb-6 space-y-3">
          <a
            href="#services"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:bg-origin-border"
          >
            Services
          </a>
          <a
            href="#brand"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:bg-origin-border"
          >
            Brand System
          </a>
          <a
            href="#srs-platform"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-origin-cyan hover:bg-origin-border"
          >
            SRS Platform Demo
          </a>
          <a
            href="#portfolio"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:bg-origin-border"
          >
            Portfolio & Case Studies
          </a>
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:bg-origin-border"
          >
            Contact & Onboarding
          </a>
          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAuth();
              }}
              className="w-full py-2.5 rounded-lg bg-origin-electric text-white text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" />
              Client Portal SSO Login
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
