import React, { useState } from 'react';
import { Filter, ArrowUpRight, X, CheckCircle, ShieldCheck, Zap, Layers } from 'lucide-react';

const projectsData = [
  {
    id: 'fintech-banking',
    title: 'FinTech Global Banking Portal & Asset System',
    category: 'Web Dev & UI/UX',
    industry: 'Financial Services',
    techStack: ['React', 'Next.js', 'Node.js', 'Tailwind', 'GraphQL'],
    metrics: '+42% Retention | 99.99% Uptime',
    shortDesc: 'Multi-tenant high-throughput enterprise banking portal built with sub-800ms telemetry and strict WCAG 2.1 AAA high-contrast design system.',
    problem: 'Legacy banking portal suffered from slow load times (>3.8s), non-accessible colors, and fragmented visual components across 5 regional branches.',
    solution: 'Engineered a modern micro-frontend architecture with Next.js & React, integrated real-time GraphQL API telemetry, and deployed OriginSOLUTION high-contrast design system.',
    results: [
      'Reduced average dashboard transaction latency to 420ms.',
      'Achieved 100% WCAG 2.1 AAA accessibility compliance score.',
      'Boosted daily active user retention by 42% in first quarter.'
    ]
  },
  {
    id: 'aerospace-brand-engine',
    title: 'AeroSpace Vector Asset & Brand Infrastructure',
    category: 'Brand Engine',
    industry: 'Aerospace & Defense',
    techStack: ['SVG Engine', 'Node.js', 'Docker', 'AWS S3', 'WebGL'],
    metrics: '-80% Review Cycles | 100% Vector Precision',
    shortDesc: 'Automated vector rendering engine with clear-space grid spacing margin overlays and light/dark theme validation for aerospace engineering collateral.',
    problem: 'High-resolution CAD and vector marketing assets were inconsistent across 12 international engineering teams without clear spacing enforcement.',
    solution: 'Built OriginSOLUTION Brand Asset Management Engine (FR-1.0) with automated safe-space margin overlays and instant light/dark theme preview toggles.',
    results: [
      'Cut brand compliance review turnaround times from 5 days to 2 hours.',
      'Standardized vector logo assets across 12,000+ technical documents.',
      'Zero asset distortion reported in print and web deployments.'
    ]
  },
  {
    id: 'healthpulse-telehealth',
    title: 'HealthPulse Telehealth Portal & Execution Tracker',
    category: 'Web Dev',
    industry: 'Healthcare & MedTech',
    techStack: ['Next.js', 'Tailwind', 'WebSockets', 'FastAPI', 'PostgreSQL'],
    metrics: '200k+ PDF Reports | HIPAA Compliant',
    shortDesc: 'Real-time patient execution tracker and automated medical documentation PDF compiler with end-to-end TLS 1.3 encryption.',
    problem: 'Patients and clinicians lacked real-time visibility into lab reports and needed instant, securely compiled medical specification exports.',
    solution: 'Designed an interactive execution tracker with real-time milestone progress bars (FR-2.1) and automated PDF document compilation pipeline (FR-4.3).',
    results: [
      'Compiled and delivered over 200,000 HIPAA-compliant PDF lab reports.',
      'Maintained 99.9% uptime SLA across peak pandemic appointment surges.',
      'Received 95% clinician satisfaction score for intuitive navigation.'
    ]
  },
  {
    id: 'omniretail-growth',
    title: 'OmniRetail AI E-Commerce Engine & Growth Platform',
    category: 'Digital Strategy',
    industry: 'Enterprise Retail',
    techStack: ['React', 'Node.js', 'Redis', 'Tailwind CSS', 'Stripe API'],
    metrics: '+65% Conversion | 1.1s Page Load',
    shortDesc: 'High-conversion e-commerce growth platform featuring dynamic product recommendation sliders and sub-1.2s checkout latency.',
    problem: 'Mobile checkout funnel had high drop-off rates due to slow mobile rendering (>4.2s) and cluttered typography hierarchy.',
    solution: 'Re-architected the entire storefront with high-contrast UI, lightweight CSS tokens, and real-time inventory WebSocket updates.',
    results: [
      'Increased mobile checkout conversion rate by 65%.',
      'Lowered page load latency from 4.2s to 1.1s.',
      'Scaled seamlessly to support Black Friday traffic spikes of 85,000 concurrent users.'
    ]
  }
];

const categories = ['All', 'Web Dev & UI/UX', 'Brand Engine', 'Web Dev', 'Digital Strategy'];

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = activeCategory === 'All'
    ? projectsData
    : projectsData.filter(p => p.category === activeCategory || p.industry.includes(activeCategory));

  return (
    <section id="portfolio" className="py-24 bg-origin-dark border-t border-origin-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-origin-card border border-origin-border text-origin-cyan text-xs font-mono uppercase tracking-widest mb-3">
              04. PROVEN SUCCESS
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Case Studies &amp; Technical Achievements
            </h2>
            <p className="text-slate-400 mt-2 max-w-xl text-sm leading-relaxed">
              Explore how OriginSOLUTION partners with global enterprises to engineer high-contrast design systems and sub-second web platforms.
            </p>
          </div>

          {/* Interactive Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeCategory === cat
                    ? 'bg-origin-cyan text-origin-black font-extrabold shadow-glow-cyan'
                    : 'bg-origin-card text-slate-400 hover:text-white border border-origin-border'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              onClick={() => setSelectedProject(proj)}
              className="glass-panel glass-panel-hover rounded-2xl p-8 border border-origin-border flex flex-col justify-between cursor-pointer group"
            >
              <div>
                {/* Header Tag */}
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-1 rounded bg-origin-cyan/10 text-origin-cyan text-[11px] font-mono border border-origin-cyan/20">
                    {proj.industry}
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-slate-500 group-hover:text-origin-cyan group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-extrabold text-white mb-2 group-hover:text-origin-cyan transition-colors">
                  {proj.title}
                </h3>

                {/* Metric Badge */}
                <div className="inline-block text-xs font-mono text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/20 mb-4">
                  {proj.metrics}
                </div>

                {/* Short Description */}
                <p className="text-xs text-slate-300 leading-relaxed mb-6">
                  {proj.shortDesc}
                </p>
              </div>

              {/* Tech Stack Pills & Action Link */}
              <div className="pt-4 border-t border-origin-border/60 flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {proj.techStack.slice(0, 4).map((tech, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded bg-origin-dark text-[10px] font-mono text-slate-400 border border-origin-border">
                      {tech}
                    </span>
                  ))}
                </div>
                <span className="text-xs font-bold text-origin-cyan group-hover:underline">
                  Deep-Dive Case Study &rarr;
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Modal View for Case Study Deep-Dive */}
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <div className="glass-panel max-w-3xl w-full max-h-[90vh] overflow-y-auto rounded-2xl border border-origin-cyan/40 p-6 md:p-8 space-y-6 shadow-2xl relative">
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 p-2 rounded-lg bg-origin-card border border-origin-border text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div>
                <span className="px-3 py-1 bg-origin-cyan/20 text-origin-cyan text-xs font-mono rounded border border-origin-cyan/30 uppercase">
                  {selectedProject.industry} Case Study
                </span>
                <h3 className="text-2xl font-black text-white mt-3">{selectedProject.title}</h3>
                <div className="text-xs font-mono text-emerald-400 mt-1 font-bold">{selectedProject.metrics}</div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 pt-2">
                
                {/* Problem Statement */}
                <div className="p-4 rounded-xl bg-origin-card border border-origin-border space-y-2">
                  <div className="text-xs font-mono text-rose-400 font-bold uppercase">The Challenge / Problem</div>
                  <p className="text-xs text-slate-300 leading-relaxed">{selectedProject.problem}</p>
                </div>

                {/* Solution Statement */}
                <div className="p-4 rounded-xl bg-origin-card border border-origin-border space-y-2">
                  <div className="text-xs font-mono text-origin-cyan font-bold uppercase">OriginSOLUTION Approach</div>
                  <p className="text-xs text-slate-300 leading-relaxed">{selectedProject.solution}</p>
                </div>

              </div>

              {/* Tech Stack Breakdown */}
              <div className="space-y-2">
                <div className="text-xs font-mono text-slate-400 uppercase tracking-widest">Technologies &amp; Architecture Used</div>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech, idx) => (
                    <span key={idx} className="px-3 py-1 rounded-lg bg-origin-dark text-xs font-mono text-white border border-origin-border">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Business Impact & Results */}
              <div className="space-y-3 pt-2">
                <div className="text-xs font-mono text-slate-400 uppercase tracking-widest">Measurable Business Impact</div>
                <div className="space-y-2">
                  {selectedProject.results.map((res, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-200">
                      <CheckCircle className="w-4 h-4 text-origin-cyan shrink-0 mt-0.5" />
                      <span>{res}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-origin-border flex justify-end">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-6 py-2.5 rounded-xl bg-origin-cyan text-origin-black font-extrabold text-xs uppercase"
                >
                  Close Case Study
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
