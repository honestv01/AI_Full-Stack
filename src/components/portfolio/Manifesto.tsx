import React from 'react';
import { ArrowRight } from 'lucide-react';

const Manifesto: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-600/[0.02] to-transparent" />
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-px h-64 bg-gradient-to-b from-transparent via-amber-500/30 to-transparent" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-px h-64 bg-gradient-to-b from-transparent via-orange-700/30 to-transparent" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <div className="mb-8">
          <span className="text-6xl lg:text-8xl font-serif text-amber-500/20 leading-none select-none">"</span>
        </div>

        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-relaxed mb-8">
          Products win when they solve real workflows.
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-600"> My job is to make every release count</span>
          {' '}from first user session to long-term adoption.
        </h2>

        <p className="text-stone-400 text-lg leading-relaxed max-w-2xl mx-auto mb-10">
          Software products fail when architecture, reliability, and iteration speed are treated as afterthoughts.
          I build AI-enabled full stack systems so product quality, technical constraints, and delivery planning are addressed early.
          The result is practical execution: clear architecture, measurable outcomes, and reliable deployment.
        </p>

        <div className="grid sm:grid-cols-3 gap-6 mb-12 text-left">
          <div className="p-5 rounded-xl bg-white/[0.02] border border-white/5">
            <div className="text-3xl font-bold text-amber-500 mb-2">99.9%</div>
            <div className="text-white text-sm font-medium mb-1">Uptime Target</div>
            <div className="text-stone-500 text-xs leading-relaxed">
              Reliability budgets are monitored to keep key user workflows consistently available.
            </div>
          </div>
          <div className="p-5 rounded-xl bg-white/[0.02] border border-white/5">
            <div className="text-3xl font-bold text-amber-500 mb-2">API + AI</div>
            <div className="text-white text-sm font-medium mb-1">System Coverage</div>
            <div className="text-stone-500 text-xs leading-relaxed">
              End-to-end delivery connects frontend experience, backend services, and AI workflows.
            </div>
          </div>
          <div className="p-5 rounded-xl bg-white/[0.02] border border-white/5">
            <div className="text-3xl font-bold text-amber-600 mb-2">TS + Python</div>
            <div className="text-white text-sm font-medium mb-1">Maintainable Build</div>
            <div className="text-stone-500 text-xs leading-relaxed">
              Clean service boundaries keep systems testable and easier to scale after launch.
            </div>
          </div>
        </div>

        <button
          onClick={() => scrollTo('contact')}
          className="inline-flex items-center gap-2 px-7 py-3.5 shimmer-border bg-gradient-to-r from-amber-500 to-orange-700 text-[#120b03] font-semibold rounded-xl hover:shadow-xl hover:shadow-amber-600/20 transition-all duration-300 hover:-translate-y-0.5 group"
        >
          Start Your Project
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </section>
  );
};

export default Manifesto;






