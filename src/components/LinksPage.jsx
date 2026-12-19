import React, { useMemo, useState } from 'react';
import { useTheme } from '../App';
import { personalInfo } from '../data/portfolioData';
import { resourcesData, resourcesMeta } from '../data/resourcesData';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Link2,
  Mail,
  Moon,
  Search,
  Share2,
  Star,
  Sun,
  X,
} from 'lucide-react';
import { Github, Linkedin } from './Icons';
import { copyToClipboard, resourceIconMap, resolveShareUrl } from './Resources';

export default function LinksPage({ onOpenHome }) {
  const { darkMode, setDarkMode } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(resourcesData.map((item) => item.category)));
    return ['All', ...unique];
  }, []);

  const filteredResources = useMemo(() => {
    const q = query.trim().toLowerCase();
    return resourcesData
      .filter((item) => {
        const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
        if (!matchesCategory) return false;
        if (!q) return true;
        return (
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.type.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }, [query, selectedCategory]);

  const handleCopy = async (id, url) => {
    const ok = await copyToClipboard(resolveShareUrl(url));
    if (ok) {
      setCopiedId(id);
      setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 2000);
    }
  };

  const handleShareBio = async () => {
    const shareUrl = resolveShareUrl(resourcesMeta.linksPath);
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `${personalInfo.fullName} — Resources & Links`,
          text: resourcesMeta.bioDescription,
          url: shareUrl,
        });
        return;
      } catch {
        // User cancelled or share unsupported — fall through to copy
      }
    }
    await handleCopy('bio-page', resourcesMeta.linksPath);
  };

  const handleHomeClick = (e) => {
    if (onOpenHome && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      onOpenHome();
    }
  };

  const socialLinks = [
    { icon: Github, href: personalInfo.socials.github, label: 'GitHub' },
    { icon: Linkedin, href: personalInfo.socials.linkedin, label: 'LinkedIn' },
    { icon: Mail, href: personalInfo.socials.email, label: 'Email' },
  ];

  return (
    <div className="relative z-10 min-h-screen flex flex-col">
      <div className="flex-1 w-full max-w-xl mx-auto px-5 py-8 sm:py-12">
        {/* Top Utility Bar */}
        <header className="flex items-center justify-between gap-3 mb-8">
          <a
            href="/"
            onClick={handleHomeClick}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border transition-all ${
              darkMode
                ? 'bg-[#111827]/90 border-white/10 text-[#F8FAFC] hover:border-[#6366F1]/50 hover:bg-[#111827]'
                : 'bg-white border-slate-200 text-slate-800 hover:border-indigo-400 shadow-sm'
            }`}
          >
            <ArrowLeft size={14} />
            <span>Full Portfolio</span>
          </a>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShareBio}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                copiedId === 'bio-page'
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-500'
                  : darkMode
                    ? 'bg-[#111827]/90 border-white/10 text-[#94A3B8] hover:text-white hover:border-white/20'
                    : 'bg-white border-slate-200 text-slate-700 hover:text-slate-900 shadow-sm'
              }`}
              aria-label="Share bio page link"
            >
              {copiedId === 'bio-page' ? <Check size={14} /> : <Share2 size={14} />}
              <span>{copiedId === 'bio-page' ? 'Copied' : 'Share'}</span>
            </button>

            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-full border transition-all cursor-pointer ${
                darkMode
                  ? 'bg-[#111827]/90 border-white/10 text-yellow-400 hover:bg-white/10'
                  : 'bg-white border-slate-200 text-indigo-600 hover:bg-slate-50 shadow-sm'
              }`}
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </header>

        {/* Profile Card Header */}
        <div className="text-center mb-8">
          <div className="relative mx-auto mb-4 w-24 h-24 sm:w-28 sm:h-28">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#6366F1] to-[#38BDF8] rounded-full blur-md opacity-70" />
            <div className="relative w-full h-full rounded-full overflow-hidden p-1 bg-gradient-to-tr from-[#6366F1] via-[#38BDF8] to-[#818CF8] shadow-xl">
              <img
                src={personalInfo.avatarHero}
                alt={personalInfo.fullName}
                className="w-full h-full object-cover object-top rounded-full"
              />
            </div>
          </div>

          <h1
            className={`text-2xl sm:text-3xl font-black tracking-tight mb-1.5 ${
              darkMode ? 'text-[#F8FAFC]' : 'text-slate-900'
            }`}
          >
            {personalInfo.fullName}
          </h1>

          <p
            className={`text-xs sm:text-sm font-semibold mb-2 ${
              darkMode ? 'text-[#38BDF8]' : 'text-indigo-600'
            }`}
          >
            {resourcesMeta.bioTagline}
          </p>

          <p
            className={`max-w-md mx-auto text-xs sm:text-sm leading-relaxed mb-4 ${
              darkMode ? 'text-[#94A3B8]' : 'text-slate-600'
            }`}
          >
            {resourcesMeta.bioDescription}
          </p>

          {personalInfo.isHireable && (
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] font-semibold border mb-5 ${
                darkMode
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25'
                  : 'bg-emerald-50 text-emerald-700 border-emerald-200'
              }`}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>Available for opportunities</span>
            </div>
          )}

          {/* Social Links */}
          <div className="flex items-center justify-center gap-3">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className={`p-2.5 rounded-full border transition-all magnetic-btn ${
                  darkMode
                    ? 'bg-[#111827] hover:bg-[#6366F1]/20 text-[#94A3B8] hover:text-[#F8FAFC] border-white/10'
                    : 'bg-white hover:bg-indigo-50 text-slate-600 hover:text-indigo-600 border-slate-200 shadow-sm'
                }`}
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Search & Category Filter */}
        <div className="space-y-3 mb-6">
          <div className="relative">
            <Search
              size={15}
              className={`absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none ${
                darkMode ? 'text-[#94A3B8]' : 'text-slate-400'
              }`}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Find a resource, guide, or download..."
              aria-label="Search bio links and resources"
              className={`w-full pl-10 pr-9 py-2.5 rounded-xl border text-sm outline-none transition-colors ${
                darkMode
                  ? 'bg-[#111827] border-white/10 text-[#F8FAFC] placeholder:text-[#94A3B8]/60 focus:border-[#38BDF8]'
                  : 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 shadow-sm'
              }`}
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className={`absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md cursor-pointer ${
                  darkMode
                    ? 'text-[#94A3B8] hover:text-white'
                    : 'text-slate-400 hover:text-slate-700'
                }`}
              >
                <X size={14} />
              </button>
            )}
          </div>

          <div className="flex flex-wrap justify-center gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-[#6366F1] to-[#38BDF8] text-white shadow-md shadow-[#6366F1]/25'
                    : darkMode
                      ? 'bg-[#111827] text-[#94A3B8] border border-white/10 hover:text-white'
                      : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Linktree Stacked Cards */}
        <div className="space-y-3">
          {filteredResources.length > 0 ? (
            filteredResources.map((item) => {
              const Icon = resourceIconMap[item.icon] || Link2;
              const isLocalDownload = item.isDownload && item.url.startsWith('/');
              const isCopied = copiedId === item.id;

              return (
                <div
                  key={item.id}
                  className={`group rounded-2xl border p-3.5 sm:p-4 transition-all duration-300 hover:-translate-y-0.5 ${
                    item.featured
                      ? darkMode
                        ? 'bg-[#111827] border-[#6366F1]/40 shadow-lg shadow-[#6366F1]/10'
                        : 'bg-white border-indigo-200 shadow-md shadow-indigo-100'
                      : darkMode
                        ? 'bg-[#111827]/95 border-white/10 hover:border-white/25'
                        : 'bg-white border-slate-200 hover:border-indigo-300 shadow-sm'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <a
                      href={item.url}
                      {...(isLocalDownload
                        ? { download: item.filename || true }
                        : {
                            target: '_blank',
                            rel: 'noopener noreferrer',
                            ...(item.isDownload ? { download: item.filename || true } : {}),
                          })}
                      className="flex-1 flex items-start gap-3 min-w-0"
                    >
                      <div
                        className={`p-2.5 rounded-xl flex-shrink-0 mt-0.5 ${
                          item.featured || item.isDownload
                            ? 'bg-gradient-to-br from-[#6366F1] to-[#38BDF8] text-white shadow-sm'
                            : darkMode
                              ? 'bg-white/5 text-[#38BDF8]'
                              : 'bg-indigo-50 text-indigo-600'
                        }`}
                      >
                        <Icon size={18} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="mb-0.5">
                          <span
                            className={`text-sm font-bold leading-snug ${
                              darkMode
                                ? 'text-[#F8FAFC] group-hover:text-[#38BDF8]'
                                : 'text-slate-900 group-hover:text-indigo-600'
                            } transition-colors`}
                          >
                            {item.title}
                            {item.featured && (
                              <Star
                                size={12}
                                className="inline-block ml-1.5 -mt-0.5 text-amber-400 fill-amber-400 align-middle"
                                aria-label="Pinned"
                              />
                            )}
                          </span>
                        </div>

                        <p
                          className={`text-xs leading-relaxed line-clamp-2 ${
                            darkMode ? 'text-[#94A3B8]' : 'text-slate-600'
                          }`}
                        >
                          {item.description}
                        </p>

                        <div className="flex flex-wrap items-center gap-2 mt-2">
                          <span
                            className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded border ${
                              darkMode
                                ? 'bg-white/5 text-[#38BDF8] border-white/10'
                                : 'bg-sky-50 text-sky-700 border-sky-200'
                            }`}
                          >
                            {item.type}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 text-[11px] font-semibold ${
                              darkMode ? 'text-[#818CF8]' : 'text-indigo-600'
                            }`}
                          >
                            {item.isDownload ? <Download size={11} /> : <ArrowUpRight size={12} />}
                            <span>
                              {item.actionLabel || (item.isDownload ? 'Download' : 'Open Link')}
                            </span>
                          </span>
                        </div>
                      </div>
                    </a>

                    <div className="flex flex-col gap-1.5 flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => handleCopy(item.id, item.url)}
                        title={isCopied ? 'Link copied!' : 'Copy resource link'}
                        aria-label={isCopied ? 'Link copied' : `Copy link for ${item.title}`}
                        className={`p-2 rounded-xl border transition-all cursor-pointer ${
                          isCopied
                            ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30'
                            : darkMode
                              ? 'bg-white/5 hover:bg-white/10 text-[#94A3B8] hover:text-white border-white/10'
                              : 'bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 border-slate-200'
                        }`}
                      >
                        {isCopied ? <Check size={14} /> : <Copy size={14} />}
                      </button>

                      {item.secondaryUrl && (
                        <a
                          href={item.secondaryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={item.secondaryLabel || 'Source'}
                          aria-label={item.secondaryLabel || 'Source'}
                          className={`p-2 rounded-xl border transition-all ${
                            darkMode
                              ? 'bg-white/5 hover:bg-white/10 text-[#94A3B8] hover:text-white border-white/10'
                              : 'bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 border-slate-200'
                          }`}
                        >
                          <Github size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div
              className={`rounded-2xl border p-8 text-center ${
                darkMode ? 'bg-[#111827] border-white/10' : 'bg-white border-slate-200'
              }`}
            >
              <p className={`text-sm mb-3 ${darkMode ? 'text-[#94A3B8]' : 'text-slate-600'}`}>
                No resources match "{query}".
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedCategory('All');
                }}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#6366F1] to-[#38BDF8] cursor-pointer"
              >
                Show All Links
              </button>
            </div>
          )}
        </div>

        {/* Footer CTA */}
        <footer className={`mt-10 pt-6 border-t text-center space-y-3 ${
          darkMode ? 'border-white/10' : 'border-slate-200'
        }`}>
          <a
            href="/"
            onClick={handleHomeClick}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition-all ${
              darkMode
                ? 'bg-[#111827] border-white/10 text-[#F8FAFC] hover:border-[#38BDF8]/50'
                : 'bg-white border-slate-200 text-slate-800 hover:border-indigo-400 shadow-sm'
            }`}
          >
            <span>Explore Full Engineering Portfolio</span>
            <ArrowUpRight size={15} />
          </a>

          <p className={`text-[11px] ${darkMode ? 'text-[#94A3B8]' : 'text-slate-500'}`}>
            © {new Date().getFullYear()} {personalInfo.fullName} • {personalInfo.location}
          </p>
        </footer>
      </div>
    </div>
  );
}
