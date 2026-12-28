import React from 'react';
import { Section, useTheme } from '../App';
import { currentlyBuildingData } from '../data/portfolioData';
import { Activity, Radio, Cpu, ArrowUpRight, ShieldCheck, Sparkles } from 'lucide-react';

export default function CurrentlyBuilding() {
  const { darkMode } = useTheme();

  return (
    <Section id="building" className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-semibold tracking-widest uppercase mb-3 text-quiet flex items-center justify-center gap-1.5">
            <Radio size={16} className="text-emerald-500 animate-pulse" />
            Active Engineering Sprints
          </p>
          <h2 className={`text-3xl md:text-5xl font-black mb-4 ${darkMode ? 'text-ink-50' : 'text-ink-900'}`}>
            Currently Building
          </h2>
          <div className="w-12 h-[3px] bg-signal mx-auto rounded-full mb-4" />
          <p className={`max-w-xl mx-auto text-sm md:text-base ${darkMode ? 'text-ink-400' : 'text-ink-600'}`}>
            A transparent window into the scalable backend architectures, AI pipelines, and distributed systems I am currently engineering.
          </p>
        </div>

        {/* Sprint Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {currentlyBuildingData.map((item) => (
            <div
              key={item.id}
              className={`p-6 sm:p-7 rounded-2xl border card-hover flex flex-col justify-between transition-colors ${
                darkMode ? 'bg-ink-850 border-white/10' : 'bg-white border-ink-200 shadow-lg'
              }`}
            >
              <div>
                {/* Status Indicator */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25 flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
                    {item.status}
                  </span>
                  <span className={`text-xs font-mono font-bold ${darkMode ? 'text-brand' : 'text-brand'}`}>
                    {item.progress}% Complete
                  </span>
                </div>

                {/* Progress Bar */}
                <div className={`w-full h-1.5 rounded-full mb-4 overflow-hidden ${
                  darkMode ? 'bg-white/10' : 'bg-ink-100'
                }`}>
                  <div
                    style={{ width: `${item.progress}%` }}
                    className="h-full bg-brand rounded-full"
                  />
                </div>

                <h3 className={`text-lg font-bold mb-1 ${darkMode ? 'text-ink-50' : 'text-ink-900'}`}>
                  {item.title}
                </h3>
                <p className={`text-xs font-medium mb-3 ${darkMode ? 'text-brand' : 'text-brand'}`}>
                  {item.tagline}
                </p>
                <p className={`text-xs sm:text-sm leading-relaxed mb-6 ${darkMode ? 'text-ink-400' : 'text-ink-600'}`}>
                  {item.description}
                </p>
              </div>

              {/* Tech Stack */}
              <div className={`pt-4 border-t ${darkMode ? 'border-white/5' : 'border-ink-100'}`}>
                <div className="flex flex-wrap gap-1.5">
                  {item.techStack.map((tech) => (
                    <span
                      key={tech}
                      className={`text-[11px] px-2 py-0.5 rounded-md font-mono border ${
                        darkMode ? 'bg-ink-900 text-ink-400 border-white/5' : 'bg-ink-100 text-ink-700 border-ink-200'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
