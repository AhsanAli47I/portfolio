import React, { useState, useMemo, useEffect, useRef } from 'react';
import { ExternalLink, Lock, Play } from 'lucide-react';
import { PROJECTS } from '../data/profile.js';
import { useApp } from '../context.js';

const PATTERNS = [
  'radial-gradient(circle at 50% 50%, rgba(229,50,62,.18) 0%, transparent 70%), repeating-linear-gradient(45deg,rgba(229,50,62,.04) 0 1px,transparent 1px 20px)',
  'repeating-linear-gradient(0deg,rgba(255,255,255,.03) 0 1px,transparent 1px 24px),repeating-linear-gradient(90deg,rgba(255,255,255,.03) 0 1px,transparent 1px 24px)',
  'repeating-linear-gradient(135deg,rgba(229,50,62,.06) 0 1px,transparent 1px 14px)',
  'radial-gradient(circle at 20% 80%,rgba(229,50,62,.14) 0%,transparent 50%),radial-gradient(circle at 80% 20%,rgba(124,198,255,.08) 0%,transparent 50%)',
  'conic-gradient(from 0deg at 50% 50%,rgba(229,50,62,.06) 0deg,transparent 60deg,rgba(229,50,62,.06) 120deg,transparent 180deg,rgba(229,50,62,.06) 240deg,transparent 300deg,rgba(229,50,62,.06) 360deg)',
];
function thumbPattern(cat) {
  let h = 0;
  for (let i = 0; i < cat.length; i++) h = (h * 31 + cat.charCodeAt(i)) & 0xffff;
  return PATTERNS[h % PATTERNS.length];
}
function badgeClass(s) {
  return { pub:'badge-pub', priv:'badge-priv', demo:'badge-demo', wip:'badge-wip' }[s] || 'badge-priv';
}
const SHOW_INIT = 6;

export default function Work() {
  const { t } = useApp();
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [showAll, setShowAll] = useState(false);
  const gridRef = useRef(null);

  const FILTERS = [
    { id:'all',      label: t.filterAll },
    { id:'Career',   label: t.filterCareer },
    { id:'Personal', label: t.filterPersonal },
    { id:'pub',      label: t.filterPublic },
  ];

  const filtered = useMemo(() => {
    let list = [...PROJECTS];
    if (filter === 'pub') list = list.filter(p => p.s === 'pub' || p.s === 'demo');
    else if (filter !== 'all') list = list.filter(p => p.group === filter);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(p =>
        p.t.toLowerCase().includes(q) ||
        p.cat.toLowerCase().includes(q) ||
        p.d.toLowerCase().includes(q) ||
        p.stack.some(s => s.toLowerCase().includes(q))
      );
    }
    return list;
  }, [filter, query]);

  const visible = showAll ? filtered : filtered.slice(0, SHOW_INIT);

  useEffect(() => {
    if (!gridRef.current) return;
    gridRef.current.querySelectorAll('.rv:not(.vis)').forEach((el, i) => {
      setTimeout(() => el.classList.add('vis'), i * 60);
    });
  }, [visible.length]);

  const badgeLabel = (s, l) => {
    if (s === 'pub') return t.live;
    if (s === 'demo') return t.demo;
    if (s === 'priv') return t.private;
    return l;
  };

  return (
    <section id="work" aria-labelledby="work-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="kicker rv">{t.workKicker}</p>
            <h2 className="section-heading rv d1" id="work-heading">{t.workHeading}<span className="dot">.</span></h2>
          </div>
          <div className="work-controls rv d2">
            <div className="filter-tabs" role="group" aria-label="Filter projects">
              {FILTERS.map(f => (
                <button key={f.id} className="filter-tab" aria-pressed={filter === f.id}
                  onClick={() => { setFilter(f.id); setShowAll(false); }}>
                  {f.label}
                </button>
              ))}
            </div>
            <input type="search" className="search-box" placeholder={t.searchPlaceholder}
              value={query} onChange={e => setQuery(e.target.value)} aria-label={t.searchPlaceholder} />
          </div>
        </div>

        {filtered.length === 0 && (
          <p style={{ color:'var(--muted)', padding:'40px 0' }}>{t.noProjects}</p>
        )}

        <div className="work-grid" ref={gridRef}>
          {visible.map((p, i) => (
            <article key={p.t} className="project-card rv" style={{ transitionDelay:`${i*0.07}s` }}
              data-sw={i < 3 ? 'box' : undefined}
              data-sw-dup={i >= 1 && i < 3 ? 'proj' : undefined}
              tabIndex={0} aria-label={p.t}>
              <div className="card-thumb" style={{ background: thumbPattern(p.cat) }}>
                <span className="card-thumb-title">{p.t}</span>
                <div className="card-thumb-desc">{p.d}</div>
              </div>
              <div className="card-body">
                <div className="card-meta">
                  <span className="card-cat">{p.cat}</span>
                  <span className={`badge ${badgeClass(p.s)}`}>{badgeLabel(p.s, p.l)}</span>
                </div>
                <h3 className="card-title">{p.t}</h3>
                <div className="card-stack">{p.stack.map(s => <span className="stack-chip" key={s}>{s}</span>)}</div>
                <div className="card-links">
                  {p.link && (
                    <a href={p.link} className="card-link" target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.t}`}>
                      <ExternalLink size={14} /> {t.live}
                    </a>
                  )}
                  {p.vid && (
                    <a href={`https://www.youtube.com/watch?v=${p.vid}`} className="card-link" target="_blank" rel="noopener noreferrer">
                      <Play size={14} /> Demo
                    </a>
                  )}
                  {p.s === 'priv' && !p.link && (
                    <span className="card-link" style={{ cursor:'default' }}>
                      <Lock size={14} /> {t.private}
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {filtered.length > SHOW_INIT && (
          <div className="work-more">
            <button className="btn-ghost" onClick={() => setShowAll(v => !v)}>
              {showAll ? t.showLess : `${t.seeAll} (${filtered.length})`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
