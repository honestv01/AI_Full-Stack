import React from 'react';
import { Bug, Code2, Gamepad2, Layout, Rocket, Wrench } from 'lucide-react';

type SkillGroup = {
  title: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  items: string[];
};

const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend',
    icon: Layout,
    items: ['React / Next.js', 'TypeScript UI Architecture', 'Component Systems', 'Accessible Interfaces'],
  },
  {
    title: 'Backend',
    icon: Code2,
    items: ['Node.js and Express', 'Python Services', 'REST / GraphQL APIs', 'Auth and Permissions'],
  },
  {
    title: 'AI Engineering',
    icon: Rocket,
    items: ['LLM API Integration', 'RAG Pipelines', 'Prompt Design', 'Agent Orchestration'],
  },
  {
    title: 'Data Layer',
    icon: Wrench,
    items: ['PostgreSQL Modeling', 'Redis and Queues', 'ETL Workflows', 'Caching Strategy'],
  },
  {
    title: 'Tooling',
    icon: Gamepad2,
    items: ['Git and CI/CD', 'Docker Environments', 'Automated Testing', 'Release Pipelines'],
  },
  {
    title: 'Reliability',
    icon: Bug,
    items: ['Observability and Tracing', 'Error Monitoring', 'Performance Profiling', 'Security Baselines'],
  },
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-12">
          <div className="mb-4 flex items-center gap-4">
            <div className="h-px w-12 bg-amber-500/50" />
            <span className="text-amber-500 text-sm font-medium uppercase tracking-widest">Skills & Tools</span>
          </div>

          <h2 className="text-3xl lg:text-4xl font-bold text-white leading-tight">
            Required stack for
            <span className="bg-gradient-to-r from-amber-400 via-amber-600 to-amber-600 bg-clip-text text-transparent"> AI full stack delivery.</span>
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group) => (
            <article
              key={group.title}
              className="energy-card rounded-2xl border border-white/10 bg-[#1a1308]/80 p-6 backdrop-blur-sm transition-all duration-300 hover:border-amber-500/35 hover:shadow-[0_18px_45px_-28px_rgba(217,119,6,0.45)]"
            >
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-500 shadow-[0_0_14px_rgba(245,158,11,0.3)]">
                  <group.icon size={20} />
                </div>
                <h3 className="text-2xl font-semibold text-white leading-none">{group.title}</h3>
              </div>

              <ul className="space-y-3">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-stone-200 text-lg">
                    <span className="h-2 w-2 rounded-full bg-amber-600 shadow-[0_0_10px_rgba(251,191,36,0.65)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;






