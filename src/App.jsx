import React, { useState, useEffect, useRef, createContext, useContext } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Certificates from './components/Certificates';
import DeveloperTerminal from './components/DeveloperTerminal';
import CurrentlyBuilding from './components/CurrentlyBuilding';
import ProjectDemos from './components/ProjectDemos';
import ShailenderAI from './components/ShailenderAI';
import Blogs from './components/Blogs';
import Resources from './components/Resources';
import LinksPage from './components/LinksPage';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Theme context
export const ThemeContext = createContext();
export const useTheme = () => useContext(ThemeContext);

// Scroll reveal hook
export function useScrollReveal(options = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: options.threshold || 0.1, rootMargin: options.rootMargin || '0px' }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return [ref, isVisible];
}

// Section wrapper with scroll reveal
export function Section({ children, id, className = '' }) {
  const [ref, isVisible] = useScrollReveal({ threshold: 0.05 });

  return (
    <section
      id={id}
      ref={ref}
      className={`transition-all duration-1000 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      } ${className}`}
    >
      {children}
    </section>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('shailender_theme');
    return saved !== null ? saved === 'dark' : true;
  });

  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  const isLinksRoute = /^\/(links|resources)\/?$/i.test(pathname);

  const navigateTo = (path) => {
    if (typeof window !== 'undefined' && window.location.pathname !== path) {
      window.history.pushState({}, '', path);
      setPathname(path);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  // Always open at the top (Home)
  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title = isLinksRoute
      ? 'Shailender | Resources & Links'
      : 'Shailender | AI & ML Engineer & Full Stack Developer';
  }, [isLinksRoute]);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      root.classList.remove('light');
      localStorage.setItem('shailender_theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
      localStorage.setItem('shailender_theme', 'light');
    }
  }, [darkMode]);

  return (
    <ThemeContext.Provider value={{ darkMode, setDarkMode }}>
      <div className={`min-h-screen relative transition-colors duration-500 ${
        darkMode 
          ? 'bg-ink-900 text-ink-50' 
          : 'bg-ink-50 text-ink-900'
      }`}>
        {isLinksRoute ? (
          <LinksPage onOpenHome={() => navigateTo('/')} />
        ) : (
          <>
            {/* Navbar */}
            <Navbar />

            {/* Main Content */}
            <main className="relative z-10">
              <Hero />
              <About />
              <Projects />
              <Skills />
              <Experience />
              <Education />
              <Certificates />
              <DeveloperTerminal />
              <CurrentlyBuilding />
              <ProjectDemos />
              <Blogs />
              <Resources onOpenLinks={() => navigateTo('/links')} />
              <Contact />
            </main>

            {/* Floating AI Portfolio Assistant */}
            <ShailenderAI />

            {/* Footer */}
            <Footer onOpenLinks={() => navigateTo('/links')} />
          </>
        )}
      </div>
    </ThemeContext.Provider>
  );
}
