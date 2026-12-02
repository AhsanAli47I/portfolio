import React, { useEffect, useRef } from 'react';
import { SKILLS, PROCESS } from '../data/profile.js';
import { useApp } from '../context.js';

export default function About() {
  const { t } = useApp();
  const barRefs = useRef([]);

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const idx = parseInt(e.target.dataset.idx, 10);
          e.target.style.width = SKILLS[idx].level + '%';
        }
      });
    }, { threshold: 0.3 });
    barRefs.current.forEach(el => { if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  return (
    <section id="about" aria-labelledby="about-heading">
      <div className="container">
        <p className="kicker rv">{t.aboutKicker}</p>
        <h2 className="section-heading rv d1" id="about-heading" style={{ marginBottom: 56 }}>
          {t.aboutHeading}<span className="dot">.</span>
        </h2>

        <div className="about-grid">
          {/* Col 1: Bio + CV Download + Skills */}
          <div>
            <p className="about-bio rv" data-sw="text">{t.bioParagraph}</p>

            {/* Experience card */}
            <div style={{ padding:'24px', background:'var(--bg2)', border:'1px solid var(--line)', borderRadius:'var(--radius)', marginBottom:28 }} className="rv d1" data-sw="box">
              <p style={{ fontSize:11, fontWeight:700, letterSpacing:'.1em', textTransform:'uppercase', color:'var(--muted)', marginBottom:8 }}>{t.expRole}</p>
              <p style={{ fontFamily:'var(--disp)', fontSize:20, textTransform:'uppercase', marginBottom:6 }}>{t.expOrg}</p>
              <p style={{ fontSize:12, color:'var(--muted)', marginBottom:12 }}>Jan 2024 — Present</p>
              <p style={{ fontSize:14, color:'var(--ink2)', lineHeight:1.65 }}>{t.expSummary}</p>
              <div style={{ display:'flex', gap:6, flexWrap:'wrap', marginTop:12 }}>
                {['MERN','Laravel','React Native','Supabase','PostgreSQL','Cloud Hosting'].map(tag => (
                  <span key={tag} style={{ padding:'3px 10px', background:'var(--bg3)', border:'1px solid var(--line)', color:'var(--muted)', fontSize:10, fontWeight:600, letterSpacing:'.04em', borderRadius:2 }}>{tag}</span>
                ))}
              </div>
            </div>

            {/* ── CV Download ── */}
            <div className="cv-download-wrap rv d2" data-sw="box">
              <a
                href={import.meta.env.BASE_URL + 'docs/ahsan-ali-cv.pdf'}
                download="Ahsan-Ali-CV.pdf"
                className="btn-download"
                aria-label="Download Ahsan Ali CV PDF"
              >
                <span className="dl-icon">⬇</span>
                {t.downloadCV}
              </a>
              <p className="cv-note">{t.cvNote}</p>
            </div>

            <div className="skills-list rv d2" style={{ marginTop:28 }}>
              {SKILLS.map((s, i) => (
                <div className="skill-item" key={s.name}>
                  <div className="skill-header">
                    <span className="skill-name">{s.name}</span>
                    <span className="skill-pct">{s.level}%</span>
                  </div>
                  <div className="skill-bar">
                    <div
                      className="skill-fill"
                      ref={el => { barRefs.current[i] = el; }}
                      data-idx={i}
                      role="progressbar"
                      aria-valuenow={s.level}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={s.name}
                    />
                  </div>
                  <p className="skill-note">{s.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Col 2: Process */}
          <div>
            <p className="kicker rv" style={{ marginBottom:24 }}>{t.howIWork}</p>
            <div className="process-list rv d1">
              {PROCESS.map((p, i) => (
                <div className="process-step" key={p.n} data-sw="box">
                  <div className="process-num" aria-hidden="true">{p.n}</div>
                  <div className="process-content">
                    <p className="process-title">{p.title}</p>
                    <p className="process-desc">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Col 3: Quote */}
          <div>
            <div className="quote-card rv d2" data-sw="box">
              <p className="quote-text" data-sw="text">{t.quote}</p>
              <p className="quote-attr">{t.quoteAttr}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
