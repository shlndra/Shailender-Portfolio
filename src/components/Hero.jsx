import React, { useState, useEffect } from 'react';
import { useTheme } from '../App';
import { personalInfo } from '../data/portfolioData';
import { Mail, Download, ArrowDown, Sparkles, Terminal as TerminalIcon, Code2, Cpu } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import HeroCanvas3D from './HeroCanvas3D';

export default function Hero() {
  const { darkMode } = useTheme();
  const [showContent, setShowContent] = useState(false);
  const [activeRoleIndex, setActiveRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 150);
    return () => clearTimeout(timer);
  }, []);

  // Cycle target roles every 2.5s
  useEffect(() => {
    const roleInterval = setInterval(() => {
      setActiveRoleIndex((prev) => (prev + 1) % personalInfo.targetRoles.length);
    }, 2500);
    return () => clearInterval(roleInterval);
  }, []);

  const socialLinks = [
    { icon: Github, href: personalInfo.socials.github, label: 'GitHub' },
    { icon: Linkedin, href: personalInfo.socials.linkedin, label: 'LinkedIn' },
    { icon: Mail, href: personalInfo.socials.email, label: 'Email' },
  ];

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center px-6 pt-32 pb-20 md:pt-36 md:pb-24 overflow-hidden">
      <div
        className={`relative z-10 max-w-6xl mx-auto grid lg:grid-cols-12 gap-8 lg:gap-12 items-center transition-all duration-1000 ${
          showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        {/* Left Column: Heading, Subheading, Intro & CTAs */}
        <div className="lg:col-span-7 text-center lg:text-left">
          {/* Available for opportunities badge */}
          {personalInfo.isHireable && (
            <div
              className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold mb-6 border ${
                darkMode
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25'
                  : 'bg-emerald-500/10 text-emerald-700 border-emerald-500/25'
              }`}
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span>Available for opportunities</span>
            </div>
          )}

          {/* Main Heading */}
          <h1 className={`text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.12] mb-5 ${
            darkMode ? 'text-ink-50' : 'text-ink-900'
          }`}>
            Building <span>Intelligent Systems.</span>
            <br />
            Creating Real-World Impact.
          </h1>

          {/* Subheading */}
          <h2 className={`text-lg sm:text-xl md:text-2xl font-bold mb-5 ${
            darkMode ? 'text-brand' : 'text-brand'
          }`}>
            Software Engineer | AI/ML Developer | Full Stack Builder
          </h2>

          {/* Target Role Pills */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-6">
            <span className={`text-xs font-semibold uppercase tracking-wider mr-1 flex items-center gap-1 ${
              darkMode ? 'text-ink-400' : 'text-ink-500'
            }`}>
              <Cpu size={14} className={darkMode ? 'text-brand' : 'text-brand'} />
              Target Roles:
            </span>
            {personalInfo.targetRoles.map((role, idx) => (
              <span
                key={role}
                className={`text-xs px-2.5 py-1 rounded-md font-medium transition-all duration-300 ${
                  activeRoleIndex === idx
                    ? 'bg-cta text-white shadow-md scale-105'
                    : darkMode
                      ? 'bg-white/5 text-ink-400 border border-white/5'
                      : 'bg-ink-100 text-ink-700 border border-ink-200'
                }`}
              >
                {role}
              </span>
            ))}
          </div>

          {/* Introduction */}
          <p className={`max-w-2xl text-base sm:text-lg leading-relaxed mb-8 mx-auto lg:mx-0 ${
            darkMode ? 'text-ink-400' : 'text-ink-600'
          }`}>
            {personalInfo.intro}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 mb-8">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group relative px-6 sm:px-7 py-3.5 rounded-full bg-cta hover:bg-cta-hover text-white font-semibold text-sm sm:text-base magnetic-btn overflow-hidden flex items-center gap-2"
            >
              <Sparkles size={17} />
              <span>View Projects</span>
            </a>

            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="Shailender_Resume.pdf"
              className={`px-6 sm:px-7 py-3.5 rounded-full font-semibold text-sm sm:text-base magnetic-btn border transition-all flex items-center gap-2 ${
                darkMode
                  ? 'border-white/10 text-ink-50 hover:border-brand/60 hover:bg-brand/10'
                  : 'border-ink-300 text-ink-800 hover:border-brand hover:bg-ink-100 bg-white shadow-sm'
              }`}
            >
              <Download size={17} />
              <span>Resume</span>
            </a>

            <a
              href="#terminal"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#terminal')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`px-5 py-3.5 rounded-full font-semibold text-sm magnetic-btn border transition-all flex items-center gap-2 ${
                darkMode
                  ? 'border-white/10 text-ink-400 hover:text-white hover:border-brand/50 hover:bg-brand/10'
                  : 'border-ink-300 text-ink-700 hover:text-brand hover:border-brand hover:bg-ink-50 bg-white shadow-sm'
              }`}
              title="Launch Developer Terminal"
            >
              <TerminalIcon size={16} className={darkMode ? 'text-brand' : 'text-brand'} />
              <span>Interactive CLI</span>
            </a>
          </div>

          {/* Social Links & Location */}
          <div className="flex items-center justify-center lg:justify-start gap-4">
            <span className={`text-xs font-medium mr-1 ${darkMode ? 'text-ink-400' : 'text-ink-500'}`}>Connect:</span>
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className={`p-2.5 rounded-full border transition-all magnetic-btn ${
                  darkMode
                    ? 'bg-white/5 hover:bg-brand/20 text-ink-400 hover:text-ink-50 border-white/5'
                    : 'bg-ink-100 hover:bg-ink-100 text-ink-600 hover:text-brand border-ink-200'
                }`}
              >
                <Icon size={18} />
              </a>
            ))}
            <span className={`text-xs border-l pl-3 ${
              darkMode ? 'text-ink-400 border-white/10' : 'text-ink-500 border-ink-300'
            }`}>
              {personalInfo.location}
            </span>
          </div>
        </div>

        {/* Right Column: 3D Canvas Visual with Portrait Badge */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
          {/* Portrait avatar card overlay */}
          <div className="relative w-full max-w-sm flex flex-col items-center">
            {/* 3D Canvas Container */}
            <div className="w-full h-[320px] sm:h-[380px] relative flex items-center justify-center">
              <HeroCanvas3D darkMode={darkMode} />

              {/* Portrait */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto">
                <div className="relative w-28 h-28 sm:w-36 sm:h-36 group">
                  <div className="relative w-full h-full rounded-full overflow-hidden p-[3px] bg-ink-400/50">
                    <img
                      src={personalInfo.avatarHero}
                      alt={personalInfo.fullName}
                      className="w-full h-full object-cover object-top rounded-full transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Stats Pill Bar */}
            <div className="w-full grid grid-cols-2 gap-3 mt-2">
              <div className={`p-3 rounded-2xl border backdrop-blur-md text-center ${
                darkMode ? 'bg-ink-850/80 border-white/10' : 'bg-white/90 border-ink-200 shadow-md'
              }`}>
                <p className={`text-xl sm:text-2xl font-black ${darkMode ? 'text-ink-50' : 'text-ink-900'}`}>₹2,00,000+</p>
                <p className={`text-[11px] font-medium ${darkMode ? 'text-brand' : 'text-brand'}`}>Peak Monthly Revenue</p>
                <p className={`text-[10px] ${darkMode ? 'text-ink-400' : 'text-ink-500'}`}>Velrix Core Venture</p>
              </div>
              <div className={`p-3 rounded-2xl border backdrop-blur-md text-center ${
                darkMode ? 'bg-ink-850/80 border-white/10' : 'bg-white/90 border-ink-200 shadow-md'
              }`}>
                <p className={`text-xl sm:text-2xl font-black ${darkMode ? 'text-ink-50' : 'text-ink-900'}`}>Grade A+</p>
                <p className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">ISRO / IIRS Merit</p>
                <p className={`text-[10px] ${darkMode ? 'text-ink-400' : 'text-ink-500'}`}>Space Tech & Risk</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex justify-center pointer-events-auto">
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className={`animate-bounce p-2 transition-colors ${
            darkMode ? 'text-ink-400 hover:text-white' : 'text-ink-400 hover:text-ink-900'
          }`}
          aria-label="Scroll to about"
        >
          <ArrowDown size={20} />
        </a>
      </div>
    </section>
  );
}
