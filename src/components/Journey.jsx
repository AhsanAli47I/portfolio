import React, { useState } from 'react';
import { EXPERIENCE, ACHIEVEMENTS } from '../data/profile.js';
import { useApp } from '../context.js';

function AccordionItem({ role, org, start, end, summary, tags, open, onToggle, t }) {
  const id = role.replace(/\s/g, '-');
  return (
    <div className="accordion-item">
      <h3>
        <button id={`btn-${id}`} className="accordion-btn" aria-expanded={open} aria-controls={`panel-${id}`} onClick={onToggle}>
          <div>
            <div className="accordion-title">{role}</div>
            <div className="accordion-meta">{org} · {start} — {end}</div>
          </div>
          <span className="accordion-icon" aria-hidden="true">+</span>
        </button>
      </h3>
      <div id={`panel-${id}`} className={`accordion-panel${open ? ' open' : ''}`} role="region" aria-labelledby={`btn-${id}`}>
        <div className="accordion-body">
          <p>{summary}</p>
          <div className="exp-tags">{tags.map(tag => <span className="exp-tag" key={tag}>{tag}</span>)}</div>
        </div>
      </div>
    </div>
  );
}

export default function Journey() {
  const { t } = useApp();
  const [openIdx, setOpenIdx] = useState(0);

  const milestones = [
    { label: t.ms1Label, note: t.ms1Note },
    { label: t.ms2Label, note: t.ms2Note },
    { label: t.ms3Label, note: t.ms3Note },
    { label: t.ms4Label, note: t.ms4Note },
  ];

  return (
    <section id="journey" aria-labelledby="journey-heading">
      <div className="container">
        <p className="kicker rv">{t.journeyKicker}</p>
        <h2 className="section-heading rv d1" id="journey-heading" style={{ marginBottom:56 }}>
          {t.journeyHeading}<span className="dot">.</span>
        </h2>
        <div className="journey-grid">
          <div>
            <p className="kicker rv" style={{ marginBottom:24 }}>{t.rolesLabel}</p>
            {EXPERIENCE.map((item, i) => (
              <AccordionItem key={item.role+item.org} t={t}
                role={t.expRole} org={t.expOrg}
                start={item.start} end={item.end}
                summary={t.expSummary} tags={item.tags}
                open={openIdx===i} onToggle={() => setOpenIdx(openIdx===i ? -1 : i)} />
            ))}
          </div>
          <div>
            <p className="kicker rv" style={{ marginBottom:24 }}>{t.achievementsLabel}</p>
            <div className="achievements-grid rv d1">
              {ACHIEVEMENTS.map(a => (
                <div className="achievement-card" key={a.title} data-sw="box">
                  <h3 className="achievement-title" data-sw="text">{a.title}</h3>
                  <p className="achievement-type">{a.type}</p>
                  {a.desc && <p className="achievement-desc">{a.desc}</p>}
                </div>
              ))}
              <div className="achievement-card" style={{ background:'var(--red-soft)', border:'1px solid rgba(229,50,62,.2)', gridColumn:'1 / -1' }}>
                <h3 className="achievement-title" style={{ color:'var(--red)' }}>2+</h3>
                <p className="achievement-type" style={{ color:'var(--ink2)' }}>{t.yearsLabel}</p>
              </div>
            </div>

            <div style={{ marginTop:32 }} className="rv d2">
              <p className="kicker" style={{ marginBottom:16 }}>{t.milestonesLabel}</p>
              {milestones.map(m => (
                <div key={m.label} style={{ display:'flex', gap:12, padding:'12px 0', borderBottom:'1px solid var(--line)' }}>
                  <span style={{ color:'var(--red)', fontWeight:700, fontSize:20, lineHeight:1 }}>·</span>
                  <div>
                    <p style={{ fontSize:14, fontWeight:700, color:'var(--ink)' }}>{m.label}</p>
                    <p style={{ fontSize:12, color:'var(--muted)' }}>{m.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
