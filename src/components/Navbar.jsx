import React, { useState, useEffect } from 'react';
import { useTheme } from '../App';
import { personalInfo } from '../data/portfolioData';
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Education', href: '#education' },
  { name: 'Terminal', href: '#terminal' },
  { name: 'Live Demos', href: '#demos' },
  { name: 'Building', href: '#building' },
  { name: 'Resources', href: '#resources' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const { darkMode, setDarkMode } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Determine active section
      const sections = navLinks.map(link => link.href.substring(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        darkMode 
          ? 'bg-ink-900/85 backdrop-blur-xl border-b border-white/10' 
          : 'bg-white/85 backdrop-blur-xl border-b border-black/5'
      } ${
        isScrolled 
          ? 'py-3 shadow-lg' 
          : 'py-4.5'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo with profile avatar */}
          <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
             className="relative group flex items-center gap-2.5">
            <img
              src={personalInfo.avatarHero}
              alt={personalInfo.fullName}
              className="w-8 h-8 rounded-full object-cover object-top ring-1 ring-ink-400/50 transition-transform duration-300 group-hover:scale-105"
            />
            <span className={`text-xl md:text-2xl font-black tracking-tight ${darkMode ? 'text-ink-50' : 'text-ink-900'}`}>Shailender</span>
            <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-signal transition-all duration-300 group-hover:w-full`} />
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className={`relative px-2.5 xl:px-3.5 py-2 text-xs xl:text-sm font-medium whitespace-nowrap rounded-full transition-all duration-300 ${
                  activeSection === link.href.substring(1)
                    ? darkMode 
                      ? 'text-ink-50 bg-white/10' 
                      : 'text-ink-900 bg-black/5'
                    : darkMode
                      ? 'text-ink-400 hover:text-white hover:bg-white/5'
                      : 'text-ink-600 hover:text-ink-900 hover:bg-black/5'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right side: Resume + Theme toggle + Mobile menu */}
          <div className="flex items-center gap-3">
            {/* Direct Resume Link */}
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="Shailender_Resume.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-cta hover:bg-cta-hover text-white transition-all magnetic-btn"
            >
              <span>Resume</span>
              <ArrowUpRight size={13} />
            </a>

            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2.5 rounded-full transition-all duration-300 magnetic-btn ${
                darkMode 
                  ? 'bg-white/5 hover:bg-white/10 text-ink-300' 
                  : 'bg-black/5 hover:bg-black/10 text-ink-700'
              }`}
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden p-2.5 rounded-full transition-all duration-300 ${
                darkMode ? 'bg-white/5 hover:bg-white/10 text-white' : 'bg-black/5 hover:bg-black/10 text-ink-800'
              }`}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
        isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}>
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)} 
        />
        
        {/* Drawer */}
        <div className={`absolute right-0 top-0 h-full w-72 transition-transform duration-500 ease-out ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        } ${darkMode ? 'bg-ink-900/95 backdrop-blur-xl' : 'bg-white/95 backdrop-blur-xl'}`}>
          <div className="pt-24 px-6 flex flex-col gap-2">
            {navLinks.map((link, i) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className={`px-4 py-3 rounded-xl text-base font-medium transition-all duration-300 ${
                  activeSection === link.href.substring(1)
                    ? (darkMode ? 'text-ink-50 bg-white/10' : 'text-ink-900 bg-black/5')
                    : darkMode 
                      ? 'text-ink-300 hover:text-white hover:bg-white/5'
                      : 'text-ink-700 hover:text-ink-900 hover:bg-black/5'
                }`}
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                {link.name}
              </a>
            ))}

            <div className="pt-4 border-t border-white/10 mt-2">
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Shailender_Resume.pdf"
                className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm bg-cta hover:bg-cta-hover text-white"
              >
                <span>Download Resume</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
