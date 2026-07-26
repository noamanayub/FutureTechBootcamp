import React, { useState } from 'react';
import { Send, CheckCircle2, ShieldCheck, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: 'Enterprise Web Development',
    budget: '$25k - $50k',
    details: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-origin-dark relative border-t border-origin-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-origin-card border border-origin-border text-origin-cyan text-xs font-mono uppercase tracking-widest mb-3">
                05. INITIATE PROJECT
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Let's Build Smarter Digital Experiences Together.
              </h2>
              <p className="text-slate-400 mt-4 text-sm leading-relaxed">
                Whether you need a full enterprise web application, high-contrast UI/UX design system, or vector asset management engine, our engineering team responds within 24 hours.
              </p>
            </div>

            {/* Quick Contact Cards */}
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-origin-card border border-origin-border">
                <div className="w-10 h-10 rounded-lg bg-origin-cyan/10 border border-origin-cyan/30 flex items-center justify-center text-origin-cyan">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-400">Direct Engineering Email</div>
                  <a href="mailto:contact@originsolution.com" className="text-sm font-bold text-white hover:text-origin-cyan transition-colors">
                    contact@originsolution.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-origin-card border border-origin-border">
                <div className="w-10 h-10 rounded-lg bg-origin-cyan/10 border border-origin-cyan/30 flex items-center justify-center text-origin-cyan">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-400">Global Operations</div>
                  <div className="text-sm font-bold text-white">www.originsolution.com</div>
                </div>
              </div>
            </div>

            {/* SLA Guarantee Box */}
            <div className="p-4 rounded-xl bg-origin-card border border-origin-cyan/30 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-origin-cyan font-bold">
                <ShieldCheck className="w-4 h-4" />
                99.9% Service Level Agreement
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                All client proposals include detailed SRS documentation, milestone execution roadmaps, and explicit performance benchmarks.
              </p>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-2xl p-8 border border-origin-border relative shadow-2xl">
              
              {submitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-black text-white">Project Proposal Received</h3>
                  <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out to OriginSOLUTION. Our Lead Solutions Architect will review your requirements and reach back within 24 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-xl bg-origin-cyan text-origin-black font-extrabold text-xs uppercase"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-xs font-mono text-slate-400 block mb-1.5">Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Sarah Jenkins"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-origin-card border border-origin-border rounded-xl px-4 py-3 text-xs text-white focus:border-origin-cyan outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-mono text-slate-400 block mb-1.5">Work Email *</label>
                      <input
                        type="email"
                        required
                        placeholder="sarah@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-origin-card border border-origin-border rounded-xl px-4 py-3 text-xs text-white focus:border-origin-cyan outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-xs font-mono text-slate-400 block mb-1.5">Company Name</label>
                      <input
                        type="text"
                        placeholder="Apex Technologies Inc."
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full bg-origin-card border border-origin-border rounded-xl px-4 py-3 text-xs text-white focus:border-origin-cyan outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-mono text-slate-400 block mb-1.5">Primary Requirement</label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full bg-origin-card border border-origin-border rounded-xl px-4 py-3 text-xs text-white focus:border-origin-cyan outline-none"
                      >
                        <option>Enterprise Web Development</option>
                        <option>UI/UX High-Contrast Design System</option>
                        <option>Brand Asset Engine &amp; Vector System</option>
                        <option>Digital Strategy &amp; Growth Advisory</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-mono text-slate-400 block mb-1.5">Estimated Budget Tier</label>
                    <div className="grid grid-cols-3 gap-3">
                      {['$10k - $25k', '$25k - $50k', '$50k - $100k+'].map((tier) => (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => setFormData({ ...formData, budget: tier })}
                          className={`py-2.5 rounded-xl border text-xs font-semibold text-center transition-all ${
                            formData.budget === tier
                              ? 'bg-origin-cyan text-origin-black border-origin-cyan font-black shadow-glow-cyan'
                              : 'bg-origin-card text-slate-400 border-origin-border hover:text-white'
                          }`}
                        >
                          {tier}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-mono text-slate-400 block mb-1.5">Project Scope / Technical Requirements</label>
                    <textarea
                      rows={4}
                      placeholder="Outline your key project deliverables, target deadlines, or technical constraints..."
                      value={formData.details}
                      onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                      className="w-full bg-origin-card border border-origin-border rounded-xl px-4 py-3 text-xs text-white focus:border-origin-cyan outline-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-origin-cyan hover:bg-cyan-400 text-origin-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-glow-cyan transition-all"
                  >
                    <span>Submit Discovery Request</span>
                    <Send className="w-4 h-4" />
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
