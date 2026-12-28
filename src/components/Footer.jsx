import React from 'react';
import { useTheme } from '../App';
import { personalInfo } from '../data/portfolioData';
import { ArrowUp } from 'lucide-react';
import { Github, Linkedin } from './Icons';

export default function Footer({ onOpenLinks }) {
  const { darkMode } = useTheme();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLinks = (e) => {
    if (onOpenLinks && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      onOpenLinks();
    }
  };

  return (
    <footer className={`relative ${darkMode ? 'bg-ink-900' : 'bg-white'}`}>
      {/* Top line */}
      <div className="h-px bg-ink-400/25" />

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Copyright */}
          <p className={`text-xs ${darkMode ? 'text-ink-400' : 'text-ink-500'}`}>
            © {new Date().getFullYear()} {personalInfo.fullName}. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <a
              href="/links"
              onClick={handleOpenLinks}
              className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-all ${
                darkMode
                  ? 'border-white/10 text-brand hover:bg-white/5'
                  : 'border-ink-200 text-brand hover:bg-ink-100'
              }`}
            >
              Resources & Links
            </a>

            {/* Social */}
            <div className="flex items-center gap-2">
              {[
                { icon: Github, href: personalInfo.socials.github, label: 'GitHub' },
                { icon: Linkedin, href: personalInfo.socials.linkedin, label: 'LinkedIn' },
              ].map(({ icon: Icon, href, label }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`p-2 rounded-full transition-all duration-300 ${
                    darkMode 
                      ? 'text-ink-400 hover:text-brand hover:bg-white/5' 
                      : 'text-ink-500 hover:text-brand hover:bg-black/5'
                  }`}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>

            {/* Back to top */}
            <button
              onClick={scrollToTop}
              className={`p-2.5 rounded-full transition-all duration-300 magnetic-btn ${
                darkMode 
                  ? 'bg-white/5 hover:bg-brand/20 text-ink-400 hover:text-brand' 
                  : 'bg-black/5 hover:bg-brand/10 text-ink-600 hover:text-brand'
              }`}
              aria-label="Back to top"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
