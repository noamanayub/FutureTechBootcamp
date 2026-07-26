import React from 'react';
import { Code, Palette, Zap, TrendingUp, ShieldCheck, Cpu, ArrowUpRight } from 'lucide-react';

const services = [
  {
    id: 'web-dev',
    icon: Code,
    title: 'Enterprise Web Development',
    subtitle: 'High-Performance Microservices Architecture',
    description: 'Custom web application engineering with Next.js, React, and Node.js. Sub-800ms query response times and 99.9% uptime SLA.',
    tags: ['React', 'Next.js', 'Node.js', 'GraphQL', 'Docker'],
    accent: 'from-blue-500 to-origin-cyan'
  },
  {
    id: 'ui-ux',
    icon: Palette,
    title: 'UI/UX Design Systems',
    subtitle: 'WCAG 2.1 AAA High-Contrast Interfaces',
    description: 'Precision user experience design utilizing high-contrast monochrome design tokens, ergonomic navigation, and smooth component micro-interactions.',
    tags: ['Design System', 'Accessibility', 'Figma', 'Prototyping'],
    accent: 'from-origin-cyan to-indigo-500'
  },
  {
    id: 'brand-engine',
    icon: Cpu,
    title: 'Brand Asset & Vector Engine',
    subtitle: 'Automated Vector Rendering & Safe Spacing',
    description: 'Proprietary brand management module enabling live SVG validation, automated grid spacing margin indicators, and real-time dark/light theme previews.',
    tags: ['SVG Engine', 'Vector Storage', 'Grid Validation', 'Asset SDK'],
    accent: 'from-indigo-500 to-purple-500'
  },
  {
    id: 'growth-strategy',
    icon: TrendingUp,
    title: 'Digital Strategy & Growth',
    subtitle: 'End-to-End Enterprise Scale & Telemetry',
    description: 'Strategic technology advisory, cloud infrastructure scaling on Kubernetes, automated PDF specification reports, and security audit readiness.',
    tags: ['Cloud Scaling', 'ISO 27001', 'PDF Generator', 'REST/gRPC'],
    accent: 'from-purple-500 to-origin-cyan'
  }
];

export default function ServicesSection({ onSelectService }) {
  return (
    <section id="services" className="py-24 bg-origin-dark relative border-t border-origin-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-origin-card border border-origin-border text-origin-cyan text-xs font-mono uppercase tracking-widest">
            02. CORE CAPABILITIES
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Engineered for Modern Enterprises
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            From WCAG 2.1 AAA high-contrast visual systems to cloud-native web architectures, we deliver scalable solutions built for confidence and longevity.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((svc) => {
            const Icon = svc.icon;
            return (
              <div
                key={svc.id}
                className="glass-panel glass-panel-hover rounded-2xl p-8 border border-origin-border flex flex-col justify-between group"
              >
                <div>
                  {/* Top Bar with Icon & Arrow */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-origin-card border border-origin-border flex items-center justify-center text-origin-cyan group-hover:border-origin-cyan transition-colors shadow-glow-cyan">
                      <Icon className="w-6 h-6" />
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-slate-500 group-hover:text-origin-cyan group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-xl font-extrabold text-white mb-1 group-hover:text-origin-cyan transition-colors">
                    {svc.title}
                  </h3>
                  <div className="text-xs font-mono text-origin-cyan mb-4">{svc.subtitle}</div>

                  {/* Description */}
                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    {svc.description}
                  </p>
                </div>

                {/* Tech Tags */}
                <div className="pt-4 border-t border-origin-border/60 flex flex-wrap items-center gap-2">
                  {svc.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-origin-dark border border-origin-border text-[11px] font-mono text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
