import React, { useMemo, useState } from 'react';
import { Section, useTheme } from '../App';
import { resourcesData, resourcesMeta } from '../data/resourcesData';
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  FileText,
  FolderOpen,
  Globe,
  Link2,
  Search,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { Github } from './Icons';

export const resourceIconMap = {
  'file-text': FileText,
  folder: FolderOpen,
  github: Github,
  globe: Globe,
  book: BookOpen,
  sparkles: Sparkles,
  code: Code2,
  link: Link2,
  download: Download,
};

export function resolveShareUrl(url) {
  if (!url) return '';
  if (/^https?:\/\//i.test(url) || url.startsWith('mailto:') || url.startsWith('tel:')) {
    return url;
  }
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://shailender.live';
  return `${origin}${url.startsWith('/') ? url : `/${url}`}`;
}

export async function copyToClipboard(text) {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export default function Resources({ onOpenLinks }) {
  const { darkMode } = useTheme();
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

  const handleOpenLinksClick = (e) => {
    if (onOpenLinks && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      onOpenLinks();
    }
  };

  const bioUrlLabel =
    typeof window !== 'undefined'
      ? `${window.location.host}${resourcesMeta.linksPath}`
      : `shailender.live${resourcesMeta.linksPath}`;

  return (
    <Section id="resources" className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p
            className={`text-sm font-semibold tracking-widest uppercase mb-3 flex items-center justify-center gap-1.5 ${
              darkMode ? 'text-[#38BDF8]' : 'text-indigo-600'
            }`}
          >
            <Link2 size={16} />
            {resourcesMeta.eyebrow}
          </p>
          <h2
            className={`text-3xl md:text-5xl font-black mb-4 ${
              darkMode ? 'text-[#F8FAFC]' : 'text-slate-900'
            }`}
          >
            {resourcesMeta.headingStart}{' '}
            <span className="gradient-text">{resourcesMeta.headingHighlight}</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#6366F1] to-[#38BDF8] mx-auto rounded-full mb-4" />
          <p
            className={`max-w-2xl mx-auto text-sm md:text-base ${
              darkMode ? 'text-[#94A3B8]' : 'text-slate-600'
            }`}
          >
            {resourcesMeta.subtitle}
          </p>
        </div>

        {/* Shareable Linktree Callout Bar */}
        <div
          className={`mb-10 rounded-2xl border p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 ${
            darkMode
              ? 'bg-[#111827] border-white/10'
              : 'bg-white border-slate-200 shadow-lg'
          }`}
        >
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-[#6366F1] to-[#38BDF8] text-white shadow-md shadow-[#6366F1]/25 flex-shrink-0">
              <Download size={20} />
            </div>
            <div>
              <p
                className={`text-sm sm:text-base font-bold ${
                  darkMode ? 'text-[#F8FAFC]' : 'text-slate-900'
                }`}
              >
                Using this as a Linktree? Share the dedicated bio page:
              </p>
              <p
                className={`text-xs sm:text-sm font-mono mt-0.5 break-all ${
                  darkMode ? 'text-[#38BDF8]' : 'text-indigo-600'
                }`}
              >
                {bioUrlLabel}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0">
            <button
              type="button"
              onClick={() => handleCopy('bio-link', resourcesMeta.linksPath)}
              className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                copiedId === 'bio-link'
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-500'
                  : darkMode
                    ? 'bg-white/5 hover:bg-white/10 text-[#F8FAFC] border-white/10'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-200'
              }`}
            >
              {copiedId === 'bio-link' ? <Check size={15} /> : <Copy size={15} />}
              <span>{copiedId === 'bio-link' ? 'Copied Bio Link' : 'Copy /links URL'}</span>
            </button>

            <a
              href={resourcesMeta.linksPath}
              onClick={handleOpenLinksClick}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#6366F1] to-[#38BDF8] shadow-md shadow-[#6366F1]/25 hover:opacity-95 transition-all magnetic-btn"
            >
              <span>Open Bio Page</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        {/* Search & Category Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-[#6366F1] to-[#38BDF8] text-white shadow-lg shadow-[#6366F1]/25'
                    : darkMode
                      ? 'bg-[#111827] text-[#94A3B8] border border-white/5 hover:border-white/20 hover:text-white'
                      : 'bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72 flex-shrink-0">
            <Search
              size={16}
              className={`absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none ${
                darkMode ? 'text-[#94A3B8]' : 'text-slate-400'
              }`}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search resources..."
              aria-label="Search resources"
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
                className={`absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md transition-colors cursor-pointer ${
                  darkMode
                    ? 'text-[#94A3B8] hover:text-white hover:bg-white/10'
                    : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
                }`}
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Resource Cards Grid */}
        {filteredResources.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResources.map((item) => {
              const Icon = resourceIconMap[item.icon] || Link2;
              const isLocalDownload = item.isDownload && item.url.startsWith('/');
              const isCopied = copiedId === item.id;

              return (
                <article
                  key={item.id}
                  id={`resource-${item.id}`}
                  className={`group rounded-2xl border card-hover flex flex-col justify-between transition-colors ${
                    darkMode
                      ? 'bg-[#111827] border-white/10 hover:border-[#6366F1]/40'
                      : 'bg-white border-slate-200 hover:border-indigo-300 shadow-lg'
                  }`}
                >
                  <div className="p-5 sm:p-6">
                    {/* Top Row: Badges */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                            darkMode
                              ? 'bg-[#6366F1]/15 text-[#818CF8] border-[#6366F1]/25'
                              : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                          }`}
                        >
                          {item.category}
                        </span>
                        {item.featured && (
                          <span
                            className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
                              darkMode
                                ? 'bg-amber-500/10 text-amber-300 border-amber-500/25'
                                : 'bg-amber-50 text-amber-700 border-amber-200'
                            }`}
                          >
                            <Star size={10} className="fill-current" />
                            Pinned
                          </span>
                        )}
                      </div>

                      <span
                        className={`text-[11px] font-mono font-semibold px-2 py-0.5 rounded-md border flex-shrink-0 ${
                          darkMode
                            ? 'bg-white/5 text-[#38BDF8] border-white/10'
                            : 'bg-sky-50 text-sky-700 border-sky-200'
                        }`}
                      >
                        {item.type}
                      </span>
                    </div>

                    {/* Icon + Title */}
                    <div className="flex items-start gap-3 mb-3">
                      <div
                        className={`p-2.5 rounded-xl flex-shrink-0 ${
                          darkMode
                            ? 'bg-gradient-to-br from-[#6366F1]/20 to-[#38BDF8]/20 text-[#38BDF8]'
                            : 'bg-indigo-50 text-indigo-600'
                        }`}
                      >
                        <Icon size={20} />
                      </div>
                      <div className="min-w-0">
                        <h3
                          className={`text-base sm:text-lg font-bold leading-snug transition-colors ${
                            darkMode
                              ? 'text-[#F8FAFC] group-hover:text-[#38BDF8]'
                              : 'text-slate-900 group-hover:text-indigo-600'
                          }`}
                        >
                          {item.title}
                        </h3>
                        {item.dateAdded && (
                          <p
                            className={`text-[11px] mt-0.5 ${
                              darkMode ? 'text-[#94A3B8]/80' : 'text-slate-500'
                            }`}
                          >
                            {item.dateAdded}
                          </p>
                        )}
                      </div>
                    </div>

                    <p
                      className={`text-sm leading-relaxed ${
                        darkMode ? 'text-[#94A3B8]' : 'text-slate-600'
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>

                  {/* Card Footer Actions */}
                  <div
                    className={`px-5 pb-5 pt-3 flex items-center gap-2 border-t ${
                      darkMode ? 'border-white/5' : 'border-slate-100'
                    }`}
                  >
                    <a
                      href={item.url}
                      {...(isLocalDownload
                        ? { download: item.filename || true }
                        : {
                            target: '_blank',
                            rel: 'noopener noreferrer',
                            ...(item.isDownload ? { download: item.filename || true } : {}),
                          })}
                      className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                        item.isDownload || item.featured
                          ? 'text-white bg-gradient-to-r from-[#6366F1] to-[#38BDF8] shadow-md shadow-[#6366F1]/20 hover:opacity-95'
                          : darkMode
                            ? 'bg-white/5 hover:bg-white/10 text-[#F8FAFC] border border-white/10'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200'
                      }`}
                    >
                      {item.isDownload ? <Download size={14} /> : <ExternalLink size={14} />}
                      <span>{item.actionLabel || (item.isDownload ? 'Download' : 'Open Link')}</span>
                    </a>

                    {item.secondaryUrl && (
                      <a
                        href={item.secondaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={item.secondaryLabel || 'View Source'}
                        aria-label={item.secondaryLabel || 'View Source'}
                        className={`p-2.5 rounded-xl border transition-all ${
                          darkMode
                            ? 'bg-white/5 hover:bg-white/10 text-[#94A3B8] hover:text-white border-white/10'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 border-slate-200'
                        }`}
                      >
                        <Github size={15} />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => handleCopy(item.id, item.url)}
                      title={isCopied ? 'Link copied!' : 'Copy shareable link'}
                      aria-label={isCopied ? 'Link copied' : `Copy link for ${item.title}`}
                      className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                        isCopied
                          ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30'
                          : darkMode
                            ? 'bg-white/5 hover:bg-white/10 text-[#94A3B8] hover:text-white border-white/10'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 border-slate-200'
                      }`}
                    >
                      {isCopied ? <Check size={15} /> : <Copy size={15} />}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div
            className={`rounded-2xl border p-10 text-center ${
              darkMode ? 'bg-[#111827] border-white/10' : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            <p className={`text-sm mb-4 ${darkMode ? 'text-[#94A3B8]' : 'text-slate-600'}`}>
              No resources matched "{query}" in {selectedCategory}.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('All');
              }}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#6366F1] to-[#38BDF8] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </Section>
  );
}
