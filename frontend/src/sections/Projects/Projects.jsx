import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Code2, Play, Sparkles } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import AnimatedText from '../../components/AnimatedText/AnimatedText';
import ProjectPreviewModal from '../../components/ProjectShowcase/ProjectPreviewModal';
import { useCharacter } from '../../context/CharacterContext';
import { gsap } from '../../animations/gsapConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';

function ProjectVisualPreview({ project, onOpenPreview }) {
  if (project.previewType === 'live-cosmetics') {
    return (
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#3A2B28] to-[#211816] p-6 text-[#FFF9F5]">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#F7C5B4]">
            E-Commerce for Cosmetics · MERN
          </span>
          <span className="h-2.5 w-2.5 rounded-full bg-[#EA5148]" />
        </div>
        <div className="my-6 rounded-2xl border border-white/10 bg-[#FFF9F5]/5 p-5 text-center">
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#F7C5B4]">
            Live Deployment
          </span>
          <p className="mt-2 font-serif text-2xl italic text-[#FFF9F5]">
            Bomma Cosmetics
          </p>
          <p className="mt-1 font-mono text-[11px] text-[#D8C5BE]">
            MongoDB · Express · React · Node
          </p>
        </div>
        <button
          type="button"
          onClick={() => onOpenPreview(project)}
          data-cursor="project"
          data-cursor-label="Open"
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#FFF9F5] py-2.5 text-xs font-bold text-[#29201E] transition-colors hover:bg-[#EA5148] hover:text-[#FFF9F5]"
        >
          <Play className="h-3.5 w-3.5" />
          <span>Interactive Preview</span>
        </button>
      </div>
    );
  }

  if (project.previewType === 'live-craftbox') {
    return (
      <div className="relative overflow-hidden rounded-3xl border border-[#E5CDC3] bg-[#FFF9F5] p-6">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#EA5148]">
            Image-to-3D AI · MERN
          </span>
          <Sparkles className="h-3.5 w-3.5 text-[#EA5148]" />
        </div>
        <div className="my-5 rounded-2xl border border-[#E6CEC4] bg-[#F7EAE4]/80 p-5 text-center">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#75615A]">
            Live AI 3D Studio
          </span>
          <p className="mt-2 font-display text-2xl font-extrabold text-[#29201E]">
            Craftbox AI
          </p>
          <p className="mt-1 font-mono text-[11px] text-[#75615A]">
            Image → 3D Model · MERN Stack
          </p>
        </div>
        <button
          type="button"
          onClick={() => onOpenPreview(project)}
          data-cursor="project"
          data-cursor-label="Open"
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#29201E] py-2.5 text-xs font-bold text-[#FFF9F5] transition-colors hover:bg-[#EA5148]"
        >
          <Play className="h-3.5 w-3.5" />
          <span>Interactive Preview</span>
        </button>
      </div>
    );
  }

  if (project.previewType === 'character-lab') {
    return (
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#3A2B28] to-[#211816] p-6 text-[#FFF9F5]">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#F7C5B4]">
            WebGL Stage Engine
          </span>
          <span className="h-2.5 w-2.5 rounded-full bg-[#EA5148]" />
        </div>
        <div className="my-6 flex items-center justify-center">
          <div className="relative flex h-32 w-32 items-center justify-center rounded-full bg-[#EA5148]/20 ring-1 ring-[#EA5148]/40">
            <div className="h-20 w-20 rounded-full bg-gradient-to-br from-[#EA5148] to-[#F16C5D] shadow-coral" />
            <div className="absolute -right-3 top-4 rounded-full bg-[#FFF9F5] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#29201E]">
              60fps
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onOpenPreview(project)}
          data-cursor="project"
          data-cursor-label="Open"
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#FFF9F5] py-2.5 text-xs font-bold text-[#29201E] transition-colors hover:bg-[#EA5148] hover:text-[#FFF9F5]"
        >
          <Play className="h-3.5 w-3.5" />
          <span>Launch Interactive 3D Sandbox</span>
        </button>
      </div>
    );
  }

  if (project.previewType === 'kanban-sandbox') {
    return (
      <div className="relative overflow-hidden rounded-3xl border border-[#E5CDC3] bg-[#FFF9F5] p-5">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#EA5148]">
            Workflow UI Preview
          </span>
          <span className="font-mono text-[10px] text-[#75615A]">3 Columns</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {['Queued', 'Active', 'Done'].map((col, idx) => (
            <div key={col} className="rounded-xl bg-[#F7EAE4] p-2.5">
              <div className="mb-2 font-mono text-[10px] font-bold text-[#29201E]">{col}</div>
              <div className="h-6 rounded-lg bg-[#FFF9F5]" />
              {idx !== 2 && <div className="mt-1.5 h-4 rounded-lg bg-[#F8DCD4]" />}
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => onOpenPreview(project)}
          data-cursor="project"
          data-cursor-label="Try"
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#29201E] py-2.5 text-xs font-bold text-[#FFF9F5] transition-colors hover:bg-[#EA5148]"
        >
          <Play className="h-3.5 w-3.5" />
          <span>Try Interactive Board</span>
        </button>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#E5CDC3] bg-[#F8DCD4]/60 p-5">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#29201E]">
          Instant Query Preview
        </span>
        <Sparkles className="h-3.5 w-3.5 text-[#EA5148]" />
      </div>
      <div className="space-y-2">
        <div className="rounded-full bg-[#FFF9F5] px-3 py-2 font-mono text-[11px] text-[#75615A]">
          filter: &quot;MERN + AI Triage&quot;
        </div>
        <div className="rounded-xl bg-[#FFF9F5] p-3 text-xs font-semibold text-[#29201E]">
          3 indexed workflows ready to filter live
        </div>
      </div>
      <button
        type="button"
        onClick={() => onOpenPreview(project)}
        data-cursor="project"
        data-cursor-label="Try"
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#EA5148] py-2.5 text-xs font-bold text-[#FFF9F5] transition-colors hover:bg-[#C93A32]"
      >
        <Play className="h-3.5 w-3.5" />
        <span>Open Search Playground</span>
      </button>
    </div>
  );
}

export default function Projects() {
  const sectionRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [noticeId, setNoticeId] = useState(null);
  const { triggerHoverReaction, clearHoverReaction } = useCharacter();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.project-case-study').forEach((card) => {
        gsap.fromTo(
          card,
          { y: 44, opacity: 0, clipPath: 'inset(6% 0% 0% 0% round 2rem)' },
          {
            y: 0,
            opacity: 1,
            clipPath: 'inset(0% 0% 0% 0% round 2rem)',
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 82%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleLinkAction = (project, url, kind) => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    setNoticeId(`${project.id}-${kind}`);
    setTimeout(() => setNoticeId(null), 3200);
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      data-section="projects"
      className="relative z-20 bg-[#F7EAE4] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header aligned right-offset on desktop so Kora never collides */}
        <div className="max-w-3xl lg:ml-auto lg:pl-12">
          <AnimatedText
            as="h2"
            text={portfolioData.projects.headline}
            accentWord="explore"
            className="font-display text-3xl font-extrabold leading-tight text-[#29201E] sm:text-5xl"
          />
        </div>

        {/* Asymmetric Editorial Case Studies (3 distinct compositions) */}
        <div className="mt-14 space-y-10">
          {portfolioData.projects.items.map((project, index) => {
            const isDark = project.layoutVariant === 'editorial-wide';
            const isSplit = project.layoutVariant === 'split-feature';

            return (
              <article
                key={project.id}
                onMouseEnter={() =>
                  triggerHoverReaction('thinking', `Inspecting ${project.title}`)
                }
                onMouseLeave={() => clearHoverReaction('thinking')}
                className={`project-case-study group relative overflow-hidden rounded-[2.25rem] border p-6 transition-transform duration-500 hover:-translate-y-1 sm:p-10 ${
                  isDark
                    ? 'border-[#3C2F2C] bg-[#29201E] text-[#FFF9F5] shadow-studio lg:ml-24'
                    : isSplit
                      ? 'border-[#E5CDC3] bg-[#F8DCD4] text-[#29201E] shadow-studio lg:mr-16 lg:ml-28'
                      : 'border-[#E5CDC3] bg-[#FFF9F5] text-[#29201E] shadow-studio lg:ml-36'
                }`}
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                  {/* Text & Metadata */}
                  <div className={`lg:col-span-7 ${index === 1 ? 'lg:order-2' : ''}`}>
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className={`font-mono text-2xl font-bold ${
                          isDark ? 'text-[#EA5148]' : 'text-[#EA5148]'
                        }`}
                      >
                        {project.number}
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold ${
                          isDark
                            ? 'bg-white/10 text-[#F7C5B4]'
                            : 'bg-[#F7EAE4] text-[#75615A]'
                        }`}
                      >
                        {project.badge}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                      {project.title}
                    </h3>

                    <p
                      className={`mt-3 text-sm leading-relaxed sm:text-base ${
                        isDark ? 'text-[#E5D5CE]' : 'text-[#5D4C46]'
                      }`}
                    >
                      {project.shortDescription}
                    </p>

                    <div
                      className={`mt-5 rounded-2xl border p-4 ${
                        isDark
                          ? 'border-white/10 bg-white/5'
                          : 'border-[#E6CEC4] bg-[#FFF9F5]/80'
                      }`}
                    >
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#EA5148]">
                        Problem Solved
                      </span>
                      <p
                        className={`mt-1 text-xs leading-relaxed sm:text-sm ${
                          isDark ? 'text-[#FFF9F5]/85' : 'text-[#29201E]'
                        }`}
                      >
                        {project.problem}
                      </p>
                    </div>

                    {/* Key Features */}
                    <ul className="mt-5 space-y-1.5">
                      {project.features.map((feat) => (
                        <li
                          key={feat}
                          className={`flex items-start gap-2 text-xs sm:text-sm ${
                            isDark ? 'text-[#E5D5CE]' : 'text-[#5D4C46]'
                          }`}
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EA5148]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Stack */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold ${
                            isDark
                              ? 'border border-white/15 bg-white/5 text-[#FFF9F5]'
                              : 'border border-[#E5CDC3] bg-[#FFF9F5] text-[#29201E]'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition-all ${
                          isDark
                            ? 'bg-[#EA5148] text-[#FFF9F5] hover:bg-[#F16C5D]'
                            : 'bg-[#29201E] text-[#FFF9F5] hover:bg-[#EA5148]'
                        }`}
                      >
                        <Play className="h-3.5 w-3.5" />
                        <span>Interactive Preview</span>
                      </button>

                      {!project.onlyInteractivePreview && (
                        <>
                          <button
                            type="button"
                            onClick={() => handleLinkAction(project, project.githubUrl, 'github')}
                            className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-xs font-bold transition-colors ${
                              isDark
                                ? 'border-white/20 text-[#FFF9F5] hover:border-[#EA5148]'
                                : 'border-[#29201E]/20 text-[#29201E] hover:border-[#EA5148]'
                            }`}
                          >
                            <Code2 className="h-3.5 w-3.5" />
                            <span>{project.githubUrl ? 'GitHub Repo' : 'GitHub (Configure URL)'}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleLinkAction(project, project.liveUrl, 'live')}
                            className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-xs font-bold transition-colors ${
                              isDark
                                ? 'border-white/20 text-[#FFF9F5] hover:border-[#EA5148]'
                                : 'border-[#29201E]/20 text-[#29201E] hover:border-[#EA5148]'
                            }`}
                          >
                            <span>{project.liveUrl ? 'Live Demo' : 'Live URL (Placeholder)'}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </>
                      )}
                    </div>

                    {(noticeId === `${project.id}-github` || noticeId === `${project.id}-live`) && (
                      <p
                        role="status"
                        className={`mt-3 font-mono text-[11px] ${
                          isDark ? 'text-[#F7C5B4]' : 'text-[#C93A32]'
                        }`}
                      >
                        Placeholder slot — add your real {noticeId.endsWith('github') ? 'githubUrl' : 'liveUrl'} in{' '}
                        <code>src/data/portfolioData.js</code> (or explore the Interactive Preview above).
                      </p>
                    )}
                  </div>

                  {/* Interactive Preview Panel */}
                  <div className={`lg:col-span-5 ${index === 1 ? 'lg:order-1' : ''}`}>
                    <ProjectVisualPreview
                      project={project}
                      onOpenPreview={(proj) => setSelectedProject(proj)}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectPreviewModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
