import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Plus, Search, X } from 'lucide-react';
import { CharacterCanvas } from '../Character3D/CharacterStage';
import { EXPRESSIONS, EXPRESSION_META } from '../../context/CharacterContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';

function LiveSitePreview({ project }) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs text-[#75615A]">
          Live interactive deployment: <strong className="text-[#29201E]">{project.liveUrl}</strong>
        </span>
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#EA5148] px-3.5 py-1.5 text-xs font-bold text-[#FFF9F5] transition-colors hover:bg-[#C93A32]"
        >
          <span>Open Full Site</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
      <div className="overflow-hidden rounded-2xl border border-[#E6CEC4] bg-[#FFF9F5]">
        <iframe
          src={project.liveUrl}
          title={`${project.title} Live Preview`}
          className="h-[460px] w-full border-0"
          loading="lazy"
        />
      </div>
    </div>
  );
}

function CharacterLabPreview() {
  const [expr, setExpr] = useState('celebrating');
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
      <div className="h-[280px] rounded-3xl border border-[#E6CEC4] bg-gradient-to-b from-[#FFF9F5] to-[#F8DCD4]/75 md:col-span-7">
        <CharacterCanvas mode="preview" overrideExpression={expr} dprRange={[1, 1.5]} />
      </div>
      <div className="md:col-span-5">
        <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#EA5148]">
          Live 3D Rig Sandbox
        </span>
        <h4 className="mt-1 font-display text-xl font-bold text-[#29201E]">
          Test Kora’s Expressions
        </h4>
        <p className="mt-2 text-xs leading-relaxed text-[#75615A]">
          Switch live facial & posture states directly on the procedural Three.js mascot.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {EXPRESSIONS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setExpr(item)}
              className={`rounded-full px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                expr === item
                  ? 'bg-[#EA5148] text-[#FFF9F5]'
                  : 'bg-[#F7EAE4] text-[#29201E] hover:bg-[#F8DCD4]'
              }`}
            >
              {EXPRESSION_META[item].label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function KanbanSandboxPreview() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Design warm palette tokens', status: 'Done' },
    { id: 2, title: 'Wire ScrollTrigger choreography', status: 'In Progress' },
    { id: 3, title: 'Add real project URLs in data', status: 'Queued' },
  ]);
  const [newTask, setNewTask] = useState('');

  const cycleStatus = (id) => {
    const order = ['Queued', 'In Progress', 'Done'];
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: order[(order.indexOf(t.status) + 1) % order.length] } : t
      )
    );
  };

  const addTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks((prev) => [...prev, { id: Date.now(), title: newTask.trim(), status: 'Queued' }]);
    setNewTask('');
  };

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#EA5148]">
            Interactive Sprint Board Demo
          </span>
          <p className="text-xs text-[#75615A]">Click any card to advance its workflow stage.</p>
        </div>
        <form onSubmit={addTask} className="flex items-center gap-2">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Add sample task..."
            aria-label="Add sample task"
            className="rounded-full border border-[#E6CEC4] bg-[#FFF9F5] px-3.5 py-1.5 text-xs text-[#29201E] focus:border-[#EA5148] focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1 rounded-full bg-[#29201E] px-3.5 py-1.5 text-xs font-bold text-[#FFF9F5] hover:bg-[#EA5148]"
          >
            <Plus className="h-3.5 w-3.5" /> Add
          </button>
        </form>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {['Queued', 'In Progress', 'Done'].map((col) => (
          <div key={col} className="rounded-2xl border border-[#E6CEC4] bg-[#F7EAE4]/70 p-3.5">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#29201E]">
                {col}
              </span>
              <span className="rounded-full bg-[#FFF9F5] px-2 py-0.5 font-mono text-[10px] text-[#75615A]">
                {tasks.filter((t) => t.status === col).length}
              </span>
            </div>
            <div className="space-y-2">
              {tasks
                .filter((t) => t.status === col)
                .map((task) => (
                  <button
                    key={task.id}
                    type="button"
                    onClick={() => cycleStatus(task.id)}
                    className="flex w-full items-start justify-between gap-2 rounded-xl border border-[#E5CDC3] bg-[#FFF9F5] p-3 text-left text-xs font-semibold text-[#29201E] transition hover:border-[#EA5148]"
                  >
                    <span>{task.title}</span>
                    {col === 'Done' && <Check className="h-3.5 w-3.5 shrink-0 text-[#EA5148]" />}
                  </button>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SearchPlaygroundPreview() {
  const [query, setQuery] = useState('');
  const notes = [
    { id: 1, title: 'MERN Role-Based Access', tag: 'Backend', note: 'Separate student & admin Express routes guarded by JWT middleware.' },
    { id: 2, title: 'AI Prompt Triage', tag: 'AI', note: 'Classify incoming campus tickets with structured JSON category tags.' },
    { id: 3, title: 'MongoDB + MySQL Schema', tag: 'Database', note: 'Clean status indexing for fast filtering and transparent ticket timelines.' },
  ];
  const filtered = notes.filter(
    (n) =>
      n.title.toLowerCase().includes(query.toLowerCase()) ||
      n.tag.toLowerCase().includes(query.toLowerCase()) ||
      n.note.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <div className="relative mb-4">
        <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#75615A]" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter engineering notes (e.g. WebGL, GSAP, Design)..."
          aria-label="Filter engineering notes"
          className="w-full rounded-full border border-[#E6CEC4] bg-[#FFF9F5] py-2.5 pl-10 pr-4 text-xs text-[#29201E] focus:border-[#EA5148] focus:outline-none"
        />
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {filtered.map((item) => (
          <div key={item.id} className="rounded-2xl border border-[#E6CEC4] bg-[#F7EAE4]/60 p-4">
            <span className="rounded-full bg-[#EA5148]/15 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#EA5148]">
              {item.tag}
            </span>
            <h5 className="mt-2 font-display text-sm font-bold text-[#29201E]">{item.title}</h5>
            <p className="mt-1 text-xs leading-relaxed text-[#75615A]">{item.note}</p>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="col-span-full py-6 text-center text-xs text-[#75615A]">
            No matching notes for “{query}”.
          </p>
        )}
      </div>
    </div>
  );
}

export default function ProjectPreviewModal({ project, onClose }) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#29201E]/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={reducedMotion ? { scale: 1 } : { scale: 0.94, y: 16 }}
            animate={{ scale: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { scale: 0.95, y: 10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] border border-[#E6CEC4] bg-[#FFF9F5] p-6 shadow-studio sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#F0DDD5] pb-4">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#EA5148]">
                  Project {project.number} · Interactive Preview
                </span>
                <h3 id="project-modal-title" className="mt-1 font-display text-2xl font-bold text-[#29201E]">
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project preview"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5CDC3] bg-[#F7EAE4] text-[#29201E] hover:border-[#EA5148] hover:text-[#EA5148]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6">
              {(project.previewType === 'live-cosmetics' || project.previewType === 'live-craftbox') && (
                <LiveSitePreview project={project} />
              )}
              {project.previewType === 'character-lab' && <CharacterLabPreview />}
              {project.previewType === 'kanban-sandbox' && <KanbanSandboxPreview />}
              {project.previewType === 'search-playground' && <SearchPlaygroundPreview />}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0DDD5] pt-4 text-xs text-[#75615A]">
              <span>
                {project.isPlaceholder
                  ? 'Sample interactive demo — update real URLs in src/data/portfolioData.js.'
                  : 'Interactive case study preview.'}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-[#29201E] px-4 py-2 font-semibold text-[#FFF9F5] hover:bg-[#EA5148]"
              >
                Done Exploring
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
