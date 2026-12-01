import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Moon, Sun, Zap } from 'lucide-react';
import { useApp } from '../context.js';
import { LANGUAGES } from '../data/translations.js';

export default function Header({ onSwarm }) {
  const { site, theme, setTheme, motion, setMotion, lang, setLang, t } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('#hero');
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef(null);

  const NAV = [
    { href: '#hero',    label: t.nav.home,    num: '00' },
    { href: '#work',    label: t.nav.work,    num: '01' },
    { href: '#lab',     label: t.nav.lab,     num: '02' },
    { href: '#about',   label: t.nav.about,   num: '03' },
    { href: '#journey', label: t.nav.journey, num: '04' },
    { href: '#contact', label: t.nav.contact, num: '05' },
  ];

  useEffect(() => {
    const onScroll = () => {
      const el = document.getElementById('scroll-progress');
      if (el) {
        const pct = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight) * 100;
        el.style.width = Math.min(100, pct) + '%';
      }
      for (let i = NAV.length - 1; i >= 0; i--) {
        const sec = document.querySelector(NAV[i].href);
        if (sec && sec.getBoundingClientRect().top <= 100) { setActive(NAV[i].href); break; }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [t]);

  // Close lang dropdown on outside click
  useEffect(() => {
    const handler = (e) => { if (langRef.current && !langRef.current.contains(e.target)) setLangOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
  }, [menuOpen]);

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') { setMenuOpen(false); setLangOpen(false); } };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  const currentLang = LANGUAGES.find(l => l.code === lang) || LANGUAGES[0];

  return (
    <>
      <div id="scroll-progress" aria-hidden="true" />
      <header id="header" role="banner">
        <div className="header-inner">
          <a href="#hero" className="header-logo" data-logo aria-label="Ahsan Ali home">
            {site.identity.displayName.replace('.', '')}<span className="dot">.</span>
          </a>

          <nav className="header-nav" aria-label="Main navigation">
            {NAV.map(n => (
              <a key={n.href} href={n.href} className={active === n.href ? 'active' : ''}>{n.label}</a>
            ))}
          </nav>

          <div className="header-controls">
            <button className="btn-swarm" onClick={onSwarm} aria-label="Run Builder Swarm animation">
              {t.swarm}
            </button>

            {/* Language switcher */}
            <div className="lang-switcher" ref={langRef}>
              <button
                className={`lang-btn${langOpen ? ' open' : ''}`}
                onClick={() => setLangOpen(v => !v)}
                aria-expanded={langOpen}
                aria-label="Switch language"
              >
                {currentLang.label}
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M2 3.5l3 3 3-3"/>
                </svg>
              </button>
              <div className={`lang-dropdown${langOpen ? ' open' : ''}`} role="listbox" aria-label="Language options">
                {LANGUAGES.map(l => (
                  <button
                    key={l.code}
                    className={`lang-option${lang === l.code ? ' active' : ''}`}
                    role="option"
                    aria-selected={lang === l.code}
                    onClick={() => { setLang(l.code); setLangOpen(false); }}
                  >
                    <span className="lang-code">{l.label}</span>
                    <span>{l.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              className="icon-btn"
              onClick={() => setMotion(!motion)}
              aria-pressed={motion}
              aria-label={motion ? 'Disable motion' : 'Enable motion'}
              title="Toggle motion"
            >
              <Zap size={15} />
            </button>
            <button
              className="icon-btn"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-pressed={theme === 'light'}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <a href="mailto:ahsandev400@gmail.com" className="btn-cta">{t.hireMe}</a>

            <button
              className={`menu-btn${menuOpen ? ' open' : ''}`}
              onClick={() => setMenuOpen(v => !v)}
              aria-expanded={menuOpen}
              aria-label="Toggle mobile menu"
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      <nav className={`mobile-menu${menuOpen ? ' open' : ''}`} aria-label="Mobile navigation" aria-hidden={!menuOpen}>
        {NAV.map(n => (
          <a key={n.href} href={n.href} onClick={() => setMenuOpen(false)}>
            <span className="num">{n.num}</span>{n.label}
          </a>
        ))}
        {/* Language options in mobile menu */}
        <div style={{ display:'flex', gap:8, marginTop:16 }}>
          {LANGUAGES.map(l => (
            <button
              key={l.code}
              onClick={() => { setLang(l.code); setMenuOpen(false); }}
              style={{
                padding:'6px 14px', border:'1px solid', borderColor: lang===l.code ? 'var(--red)':'var(--line2)',
                color: lang===l.code ? 'var(--red)':'var(--muted)', background:'none',
                borderRadius:'999px', fontSize:12, fontWeight:700, cursor:'pointer'
              }}
            >{l.label}</button>
          ))}
        </div>
        <button
          className="btn-swarm"
          style={{ marginTop: 20 }}
          onClick={() => { setMenuOpen(false); onSwarm(); }}
        >
          {t.swarm}
        </button>
      </nav>
    </>
  );
}
