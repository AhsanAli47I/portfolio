import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createRoot } from 'react-dom/client';

import './styles.css';
import { site } from './config/site.js';
import { AppContext } from './context.js';
import { createSwarm } from './motion/swarm.js';
import { T, LANGUAGES } from './data/translations.js';

import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Ways from './components/Ways.jsx';
import Work from './components/Work.jsx';
import Tools from './components/Tools.jsx';
import Lab from './components/Lab.jsx';
import About from './components/About.jsx';
import Journey from './components/Journey.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

const SK = site.storageKey;

function App() {
  const prefersReducedMotion = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

  const [theme, setThemeState] = useState(() => {
    try { return localStorage.getItem(`${SK}-theme`) || site.appearance.theme; } catch { return site.appearance.theme; }
  });
  const [motion, setMotionState] = useState(() => {
    if (prefersReducedMotion) return false;
    try { const v = localStorage.getItem(`${SK}-motion`); return v !== null ? v === 'true' : true; } catch { return true; }
  });
  const [lang, setLangState] = useState(() => {
    try { return localStorage.getItem(`${SK}-lang`) || 'en'; } catch { return 'en'; }
  });

  const swarmRef = useRef(null);

  const setTheme = useCallback((t) => {
    setThemeState(t);
    try { localStorage.setItem(`${SK}-theme`, t); } catch {}
    document.documentElement.setAttribute('data-theme', t);
  }, []);

  const setMotion = useCallback((m) => {
    setMotionState(m);
    try { localStorage.setItem(`${SK}-motion`, String(m)); } catch {}
    document.documentElement.classList.toggle('nomo', !m);
  }, []);

  const setLang = useCallback((code) => {
    setLangState(code);
    try { localStorage.setItem(`${SK}-lang`, code); } catch {}
    const langObj = LANGUAGES.find(l => l.code === code);
    document.documentElement.setAttribute('lang', code);
    document.documentElement.setAttribute('dir', langObj?.dir || 'ltr');
  }, []);

  // Apply on mount
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    if (!motion || prefersReducedMotion) document.documentElement.classList.add('nomo');
    const langObj = LANGUAGES.find(l => l.code === lang);
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', langObj?.dir || 'ltr');
  }, []);

  // Scroll reveal observer
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); obs.unobserve(e.target); } });
    }, { threshold: 0.12 });
    const scan = () => document.querySelectorAll('.rv:not(.vis)').forEach(el => obs.observe(el));
    scan();
    const mut = new MutationObserver(scan);
    mut.observe(document.body, { childList: true, subtree: true });
    return () => { obs.disconnect(); mut.disconnect(); };
  }, []);

  // Init swarm
  useEffect(() => {
    swarmRef.current = createSwarm({
      logo: '[data-logo]',
      finaleDelay: site.preferences.swarmFinaleDelayMs,
      finaleMessage: site.preferences.swarmFinaleMessage,
    });
    if (
      site.preferences.autoSwarmOnFirstVisit &&
      motion &&
      !prefersReducedMotion &&
      window.innerWidth >= 900 &&
      matchMedia('(pointer: fine)').matches
    ) {
      try {
        const key = `${SK}-swarm-played`;
        if (!sessionStorage.getItem(key)) {
          sessionStorage.setItem(key, '1');
          setTimeout(() => swarmRef.current?.start(), 200);
        }
      } catch {}
    }
    return () => swarmRef.current?.destroy();
  }, []);

  const runSwarm = useCallback(() => { swarmRef.current?.start(); }, []);

  const t = T[lang] || T.en;

  return (
    <AppContext.Provider value={{ site, theme, setTheme, motion, setMotion, lang, setLang, t }}>
      <Header onSwarm={runSwarm} />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Ways />
        <Work />
        <Tools />
        <Lab />
        <About />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </AppContext.Provider>
  );
}

createRoot(document.getElementById('root')).render(<App />);
