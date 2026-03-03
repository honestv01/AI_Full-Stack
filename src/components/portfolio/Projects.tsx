import React, { useEffect, useMemo, useState } from 'react';
import { ExternalLink, Github, Search, X } from 'lucide-react';
import { createPortal } from 'react-dom';
import { projects, type Project } from './data';

const ProjectCard: React.FC<{ project: Project; onClick: () => void }> = ({ project, onClick }) => (
  <div
    onClick={onClick}
    className="energy-card project-card-animated-border group cursor-pointer bg-white/[0.02] rounded-2xl overflow-hidden hover:bg-amber-500/[0.01] transition-all duration-500"
  >
    <div className="relative overflow-hidden aspect-video">
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        onError={(event) => {
          const image = event.currentTarget;
          image.onerror = null;
          image.src = '/Background.jpg';
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#120b03] via-transparent to-transparent opacity-60" />

      <div className="absolute top-3 left-3">
        <span className="px-3 py-1 rounded-full bg-[#120b03]/80 backdrop-blur-sm border border-white/10 text-xs text-stone-300 font-medium">
          {project.category}
        </span>
      </div>

      <div className="absolute inset-0 bg-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </div>

    <div className="p-5">
      <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-amber-500 transition-colors">{project.title}</h3>
      <p className="text-stone-500 text-sm leading-relaxed mb-4 line-clamp-2">{project.description}</p>

      <div className="flex flex-wrap gap-1.5 mb-3">
        {project.tags.slice(0, 3).map((tag) => (
          <span key={tag} className="px-2 py-0.5 rounded-md bg-white/[0.04] text-stone-400 text-xs font-mono">
            {tag}
          </span>
        ))}
        {project.tags.length > 3 && (
          <span className="px-2 py-0.5 rounded-md bg-white/[0.04] text-stone-500 text-xs">+{project.tags.length - 3}</span>
        )}
      </div>

      <div className="flex items-center gap-2 pt-3 border-t border-white/5">
        <span className="text-xs text-stone-600">Systems:</span>
        {project.systems.slice(0, 2).map((system) => (
          <span key={system} className="text-xs text-amber-400/80 font-medium">
            {system}
          </span>
        ))}
      </div>
    </div>
  </div>
);

const ProjectModal: React.FC<{ project: Project; onClose: () => void }> = ({ project, onClose }) => {
  if (typeof document === 'undefined') return null;

  return createPortal(
    <div className="fixed inset-0 z-[80] grid place-items-center p-4 sm:p-6" onClick={onClose}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div
        className="relative bg-[#1a1207] border border-white/10 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
        >
          <X size={16} />
        </button>

        <div className="relative aspect-video">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover rounded-t-2xl"
            onError={(event) => {
              const image = event.currentTarget;
              image.onerror = null;
              image.src = '/Background.jpg';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a1207] via-transparent to-transparent" />
        </div>

        <div className="p-8 -mt-12 relative">
          <span className="inline-block px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-medium mb-4">
            {project.category}
          </span>
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">{project.title}</h2>
          <p className="text-stone-400 text-base leading-relaxed mb-6">{project.description}</p>

          <div className="mb-6">
            <h4 className="text-white text-sm font-semibold mb-3 uppercase tracking-wider">Tech Tags</h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/5 text-stone-300 text-sm font-mono">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h4 className="text-white text-sm font-semibold mb-3 uppercase tracking-wider">Core Systems</h4>
            <div className="flex flex-wrap gap-2">
              {project.systems.map((system) => (
                <span key={system} className="px-3 py-1.5 rounded-lg bg-orange-700/10 border border-amber-600/25 text-amber-400 text-sm font-medium">
                  {system}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 shimmer-border bg-gradient-to-r from-amber-500 to-orange-700 text-[#120b03] font-semibold text-sm rounded-lg hover:shadow-lg hover:shadow-amber-600/20 transition-all"
              >
                <ExternalLink size={14} />
                Visit Site
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 border border-stone-600 text-white text-sm font-medium rounded-lg hover:bg-white/5 transition-all"
              >
                <Github size={14} />
                Source Code
              </a>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeKeyword, setActiveKeyword] = useState<string | null>(null);

  const allProjects = useMemo(() => projects, []);

  const categoryButtons = useMemo(
    () => ['All', ...Array.from(new Set(allProjects.map((project) => project.category)))],
    [allProjects]
  );

  const keywordButtons = useMemo(
    () => Array.from(new Set(allProjects.flatMap((project) => project.tags))).slice(0, 8),
    [allProjects]
  );

  const filteredProjects = useMemo(() => {
    return allProjects.filter((project) => {
      const textPool = [project.title, project.description, project.category, ...project.tags, ...project.systems].join(' ').toLowerCase();
      const normalizedSearch = search.trim().toLowerCase();
      const matchesSearch = normalizedSearch === '' || textPool.includes(normalizedSearch);
      const matchesCategory = activeCategory === 'All' || project.category === activeCategory;
      const matchesKeyword = !activeKeyword || project.tags.includes(activeKeyword) || project.systems.includes(activeKeyword);

      return matchesSearch && matchesCategory && matchesKeyword;
    });
  }, [allProjects, search, activeCategory, activeKeyword]);

  useEffect(() => {
    if (!selectedProject) return;

    const html = document.documentElement;
    const previousHtmlOverflow = html.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    const previousBodyPaddingRight = document.body.style.paddingRight;
    const scrollbarGap = window.innerWidth - html.clientWidth;

    html.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    if (scrollbarGap > 0) {
      document.body.style.paddingRight = `${scrollbarGap}px`;
    }

    return () => {
      html.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
      document.body.style.paddingRight = previousBodyPaddingRight;
    };
  }, [selectedProject]);

  const handleKeywordClick = (keyword: string) => {
    if (activeKeyword === keyword) {
      setActiveKeyword(null);
      setSearch('');
      return;
    }

    setActiveKeyword(keyword);
    setSearch(keyword);
  };

  return (
    <section id="projects" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 mb-6">
            <span className="text-amber-500 text-sm font-medium">Projects</span>
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            Selected work in
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-600"> AI and full stack product engineering</span>
          </h2>
          <p className="text-stone-400 text-lg mb-0">
            Full project collection across AI and full stack product engineering.
          </p>
        </div>

        <div className="mb-8 space-y-3">
          <div className="flex flex-wrap gap-2">
            {categoryButtons.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                  activeCategory === category
                    ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                    : 'bg-white/[0.03] text-stone-400 border border-white/10 hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3 sm:p-4">
            <div className="flex flex-col gap-3">
              <div className="relative w-full lg:max-w-2xl">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-500" />
                <input
                  type="text"
                  placeholder="Search projects, workflows, technologies..."
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setActiveKeyword(null);
                  }}
                  className="w-full pl-10 pr-4 py-2.5 bg-black/20 border border-white/10 rounded-xl text-white text-sm placeholder:text-stone-600 focus:outline-none focus:border-amber-500/30 focus:ring-1 focus:ring-amber-500/20 transition-all"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {keywordButtons.map((keyword) => (
                  <button
                    key={keyword}
                    onClick={() => handleKeywordClick(keyword)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      activeKeyword === keyword
                        ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                        : 'bg-white/[0.03] text-stone-400 border border-white/10 hover:text-white hover:bg-white/[0.05]'
                    }`}
                  >
                    {keyword}
                  </button>
                ))}

                {(search || activeCategory !== 'All' || activeKeyword) && (
                  <button
                    onClick={() => {
                      setSearch('');
                      setActiveCategory('All');
                      setActiveKeyword(null);
                    }}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium border border-amber-500/20 text-amber-300 hover:border-amber-400/40 hover:text-white transition-all"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {filteredProjects.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} onClick={() => setSelectedProject(project)} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] py-16 text-center">
            <p className="text-stone-500 text-base">No projects match the current search.</p>
          </div>
        )}

        <div className="mt-6 text-center">
          <span className="text-stone-600 text-sm">Showing {filteredProjects.length} of {allProjects.length} projects</span>
        </div>
      </div>

      {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </section>
  );
};

export default Projects;

