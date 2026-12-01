import React, { useState } from 'react';
import { TOOLS } from '../data/profile.js';
import { useApp } from '../context.js';

export default function Tools() {
  const { t } = useApp();
  const [paused, setPaused] = useState(false);
  const [allOpen, setAllOpen] = useState(false);
  const doubled = [...TOOLS, ...TOOLS];

  return (
    <section id="tools" aria-labelledby="tools-heading">
      <div className="tools-header">
        <div>
          <p className="kicker rv">{t.toolsKicker}</p>
          <h2 className="section-heading rv d1" id="tools-heading" style={{ fontSize:'clamp(28px,4vw,56px)' }}>
            {t.toolsHeading}<span className="dot">.</span>
          </h2>
        </div>
        <div className="tools-controls rv d2">
          <button className="btn-ghost" style={{ padding:'7px 16px', fontSize:12 }}
            onClick={() => setPaused(v => !v)} aria-pressed={paused}>
            {paused ? t.resume : t.pause}
          </button>
          <button className="btn-ghost" style={{ padding:'7px 16px', fontSize:12 }}
            onClick={() => setAllOpen(v => !v)}>
            {allOpen ? t.collapseTools : t.seeAllTools}
          </button>
        </div>
      </div>
      <div className="marquee-track" aria-hidden="true">
        <div className={`marquee-inner${paused ? ' paused' : ''}`}>
          {doubled.map((tool, i) => <span className="tool-item" key={i}>{tool}</span>)}
        </div>
      </div>
      <div className={`tools-all${allOpen ? ' open' : ''}`} aria-label="All technologies">
        {TOOLS.map(tool => <span className="tool-tag" key={tool}>{tool}</span>)}
      </div>
    </section>
  );
}
