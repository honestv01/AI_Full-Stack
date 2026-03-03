import React from 'react';
import { Zap, Users, Code2, Lightbulb } from 'lucide-react';
import { IMAGES } from './data';

const values = [
  {
    icon: Zap,
    title: 'Performance First',
    description: 'Every build targets fast UX, stable backend performance, and reliable production behavior.',
  },
  {
    icon: Users,
    title: 'User-Centered Products',
    description: 'Features are designed around user workflows, clear outcomes, and measurable adoption.',
  },
  {
    icon: Code2,
    title: 'Full Stack Architecture',
    description: 'React, Node.js, Python, and database layers structured for maintainable iteration.',
  },
  {
    icon: Lightbulb,
    title: 'Production Discipline',
    description: 'I align product, engineering, and QA to ship AI-enabled features reliably.',
  },
];

const About: React.FC = () => {
  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="h-px w-12 bg-amber-500/50" />
          <span className="text-amber-500 text-sm font-medium uppercase tracking-widest">About Me</span>
        </div>

        <div className="grid lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="absolute -top-3 -left-3 w-full h-full border border-amber-500/20 rounded-2xl" />
              <div className="absolute -bottom-3 -right-3 w-full h-full border border-orange-700/20 rounded-2xl" />

              <div className="relative overflow-hidden rounded-2xl">
                <img src={IMAGES.portrait} alt="Trung-Thanh Tran" className="w-full aspect-square object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120b03] via-transparent to-transparent" />
              </div>

              <div className="float-slow absolute -bottom-6 -right-6 bg-[#120718] border border-white/10 rounded-xl p-4 shadow-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-orange-700 flex items-center justify-center">
                    <Zap size={18} className="text-[#120b03]" />
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">6+ Years Experience</div>
                    <div className="text-stone-500 text-xs">AI Product Delivery</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight">
              Building AI-powered full stack products
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-600"> for real-world businesses </span>
              and shipping products
            </h2>

            <div className="space-y-4 text-stone-400 text-lg leading-relaxed mb-10">
              <p>
                I am Trung-Thanh Tran, an AI Full Stack Developer focused on building practical, production-ready software.
                My delivery focus is end-to-end product development with modern frontend, backend, and AI integration.
              </p>
              <p>
                I have operated across product coordination, technical support, and platform delivery roles.
                This background helps me translate business goals into concrete technical decisions and reliable execution.
              </p>
              <p>
                Education includes a Master degree from Institut de la Francophonie pour l Informatique and a Bachelor degree in
                Information Technology from University of Engineering and Technology, Hanoi. Showing competence is not difficult.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="energy-card group p-5 rounded-xl bg-white/[0.02] border border-white/5 hover:border-amber-500/20 hover:bg-amber-500/[0.03] transition-all duration-300"
                >
                  <value.icon size={20} className="text-amber-500 mb-3 group-hover:scale-110 transition-transform" />
                  <h3 className="text-white font-semibold text-sm mb-1.5">{value.title}</h3>
                  <p className="text-stone-500 text-sm leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;






