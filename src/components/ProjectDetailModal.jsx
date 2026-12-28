import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, ExternalLink, Code2, Server, CheckCircle2, AlertCircle, Sparkles, Layers } from 'lucide-react';
import { Github } from './Icons';

export default function ProjectDetailModal({ project, onClose, darkMode = true }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  if (!project) return null;

  // Render on <body>: the section's translate would otherwise anchor this fixed overlay to the section
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md transition-all">
      <div
        className={`relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border p-6 sm:p-8 shadow-2xl transition-colors ${
          darkMode ? 'bg-ink-850 border-white/10 text-ink-50' : 'bg-white border-ink-200 text-ink-900 shadow-2xl'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className={`flex items-start justify-between gap-4 border-b pb-5 mb-6 ${
          darkMode ? 'border-white/10' : 'border-ink-200'
        }`}>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-brand/20 text-brand border border-brand/30">
                {project.category}
              </span>
              <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 inline-block" />
                {project.stats}
              </span>
            </div>
            <h3 className={`text-2xl sm:text-3xl font-black ${darkMode ? 'text-ink-50' : 'text-ink-900'}`}>
              {project.title}
            </h3>
            <p className={`text-sm font-medium mt-1 ${darkMode ? 'text-brand' : 'text-brand'}`}>
              {project.tagline}
            </p>
          </div>

          <button
            onClick={onClose}
            className={`p-2 rounded-full transition-colors ${
              darkMode ? 'bg-white/5 hover:bg-white/10 text-ink-400 hover:text-white' : 'bg-ink-100 hover:bg-ink-200 text-ink-500 hover:text-ink-900'
            }`}
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Action buttons (Demo & GitHub) */}
        <div className="flex flex-wrap gap-3 mb-8">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm bg-cta hover:bg-cta-hover text-white  transition-all"
            >
              <ExternalLink size={15} />
              <span>Launch Live Deployment</span>
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm border transition-all ${
                darkMode
                  ? 'border-white/10 bg-white/5 text-ink-50 hover:bg-white/10 hover:border-white/20'
                  : 'border-ink-300 bg-ink-50 text-ink-800 hover:bg-ink-100 hover:border-ink-400'
              }`}
            >
              <Github size={16} />
              <span>Inspect Source Code</span>
            </a>
          )}
        </div>

        {/* Content Sections */}
        <div className="space-y-6 text-sm sm:text-base">
          {/* Problem Statement */}
          <div className={`p-4 sm:p-5 rounded-2xl border ${
            darkMode ? 'bg-white/2 border-white/5' : 'bg-amber-50/50 border-amber-200/60'
          }`}>
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 flex items-center gap-1.5 mb-2">
              <AlertCircle size={15} />
              Problem Statement
            </h4>
            <p className={`leading-relaxed ${darkMode ? 'text-ink-400' : 'text-ink-700'}`}>
              {project.problem || project.description}
            </p>
          </div>

          {/* Solution */}
          <div className={`p-4 sm:p-5 rounded-2xl border ${
            darkMode ? 'bg-white/2 border-white/5' : 'bg-emerald-50/50 border-emerald-200/60'
          }`}>
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 mb-2">
              <CheckCircle2 size={15} />
              Proposed Solution
            </h4>
            <p className={`leading-relaxed ${darkMode ? 'text-ink-400' : 'text-ink-700'}`}>
              {project.solution || project.description}
            </p>
          </div>

          {/* Architecture */}
          {project.architecture && (
            <div className={`p-4 sm:p-5 rounded-2xl border ${
              darkMode ? 'bg-white/2 border-white/5' : 'bg-ink-100 border-ink-200'
            }`}>
              <h4 className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 mb-2 ${
                darkMode ? 'text-brand' : 'text-brand'
              }`}>
                <Server size={15} />
                Technical Architecture
              </h4>
              <p className={`leading-relaxed ${darkMode ? 'text-ink-400' : 'text-ink-700'}`}>
                {project.architecture}
              </p>
            </div>
          )}

          {/* Contribution */}
          {project.contribution && (
            <div className={`p-4 sm:p-5 rounded-2xl border ${
              darkMode ? 'bg-white/2 border-white/5' : 'bg-ink-100 border-ink-200'
            }`}>
              <h4 className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 mb-2 ${
                darkMode ? 'text-brand' : 'text-brand'
              }`}>
                <Code2 size={15} />
                My Contribution & Engineering Execution
              </h4>
              <p className={`leading-relaxed ${darkMode ? 'text-ink-400' : 'text-ink-700'}`}>
                {project.contribution}
              </p>
            </div>
          )}

          {/* Technologies Used */}
          <div>
            <h4 className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 mb-3 ${
              darkMode ? 'text-ink-400' : 'text-ink-500'
            }`}>
              <Layers size={14} />
              Technologies & Frameworks
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${
                    darkMode
                      ? 'bg-white/5 text-ink-50 border-white/10'
                      : 'bg-ink-100 text-ink-800 border-ink-200'
                  }`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
