import React, { useEffect, useRef } from 'react';
import { MapPin, ArrowRight } from 'lucide-react';
import { useApp } from '../context.js';
import { STATS } from '../data/profile.js';

export default function Hero() {
  const { site, motion, t } = useApp();
  const { identity } = site;
  const statRefs = useRef([]);
  const animated = useRef(false);

  useEffect(() => {
    animated.current = false;
  }, []);

  useEffect(() => {
    if (!motion) return;
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting && !animated.current) {
          animated.current = true;
          statRefs.current.forEach((el, i) => {
            if (!el) return;
            const raw = STATS[i].value.replace(/[^0-9]/g, '');
            const target = parseInt(raw, 10);
            const suffix = STATS[i].value.replace(/[0-9]/g, '');
            if (!target) return;
            const dur = 1200, t0 = performance.now();
            const step = now => {
              const p = Math.min(1, (now - t0) / dur);
              el.textContent = Math.round(p * p * target) + suffix;
              if (p < 1) requestAnimationFrame(step);
              else el.textContent = STATS[i].value;
            };
            requestAnimationFrame(step);
          });
        }
      });
    }, { threshold: 0.4 });
    const el = document.querySelector('.hero-right');
    if (el) obs.observe(el);
    return () => obs.disconnect();
  }, [motion]);

  const nameParts = identity.fullName.split(' ');
  const firstName = nameParts[0];
  const lastName = nameParts.slice(1).join(' ');

  return (
    <section id="hero" aria-labelledby="hero-name">
      <p className="hero-bg-word" aria-hidden="true">PORTFOLIO</p>
      <div className="hero-main">
        {/* Left */}
        <div className="hero-left">
          <p className="hero-role-line rv" data-sw="text">{identity.profession}</p>
          <span className="hero-pill rv d1" data-sw="box">{t.availability}</span>
          <p className="hero-script rv d1" data-sw="text">{t.helloIm}</p>
          <h1 className="hero-name rv d2" id="hero-name" data-sw="text">
            {firstName}<br /><span className="last">{lastName}</span>
          </h1>
          <p className="hero-headline rv d2" data-sw="text">
            {t.headline[0]}<br />{t.headline[1]}<span className="dot">.</span>
          </p>
          <p className="hero-intro rv d3" data-sw="text">{t.intro}</p>
          <div className="hero-ctas rv d3">
            <a href="#work" className="btn-primary" data-sw="box">
              {t.viewWork} <span className="arrow" aria-hidden="true"><ArrowRight size={16} /></span>
            </a>
            <a href="mailto:ahsandev400@gmail.com" className="btn-ghost" data-sw="box">
              {t.getInTouch}
            </a>
          </div>
          {identity.showLocation && (
            <p className="hero-location rv d4" data-sw="text">
              <MapPin size={14} aria-hidden="true" />
              {identity.location}
            </p>
          )}
        </div>

        {/* Centre */}
        <div className="hero-centre">
          <div className="portrait-wrap rv d2" data-sw="media">
            <span className="portrait-ring" aria-hidden="true" />
            <img
              src={identity.portrait}
              alt={identity.portraitAlt}
              className="portrait-img"
              width="260"
              height="260"
            />
            {identity.statusChips.length > 0 && (
              <div className="portrait-chips" aria-label="Status">
                {identity.statusChips.map(c => (
                  <span key={c} className={`chip${c === 'AVAILABLE' ? ' active' : ''}`}>{c}</span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right */}
        <div className="hero-right">
          <div className="hero-motto rv" data-sw="box">Full Stack. End to End.</div>
          {STATS.map((s, i) => (
            <div className="stat-item rv" key={s.label} style={{ transitionDelay: `${0.1 * i}s` }}>
              <span className="stat-value" ref={el => { statRefs.current[i] = el; }} data-sw="text">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="hero-bottom">
        <span className="hero-bottom-item">
          <span>{t.since}</span>
          <span style={{ color:'var(--ink2)', fontWeight:700 }}>Jan 2024</span>
        </span>
        <span className="hero-bottom-item">
          <span>{t.stack}</span>
          <span style={{ color:'var(--ink2)', fontWeight:700 }}>MERN · Laravel · React Native</span>
        </span>
        <span className="scroll-hint" aria-hidden="true">
          <span className="scroll-line" />
          {t.scrollDiscover}
        </span>
      </div>
    </section>
  );
}
