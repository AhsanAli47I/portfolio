import React, { useState, useEffect, useRef, useCallback } from 'react';
import { CP, LAB_BEFORE, LAB_AFTER } from '../data/profile.js';
import { useApp } from '../context.js';

function BeforeAfterSlider() {
  const { t } = useApp();
  const [x, setX] = useState(50);
  const wrapRef = useRef(null);
  const dragging = useRef(false);

  const setFromEvent = useCallback((clientX) => {
    if (!wrapRef.current) return;
    const r = wrapRef.current.getBoundingClientRect();
    setX(Math.max(5, Math.min(95, (clientX - r.left) / r.width * 100)));
  }, []);

  return (
    <div ref={wrapRef} className="slider-wrap"
      role="slider" aria-valuemin={5} aria-valuemax={95} aria-valuenow={Math.round(x)}
      aria-label="Before / After comparison slider" tabIndex={0}
      onPointerDown={e => { dragging.current=true; wrapRef.current?.setPointerCapture(e.pointerId); setFromEvent(e.clientX); }}
      onPointerMove={e => { if(dragging.current) setFromEvent(e.clientX); }}
      onPointerUp={() => { dragging.current=false; }}
      onKeyDown={e => { if(e.key==='ArrowLeft') setX(v=>Math.max(5,v-5)); if(e.key==='ArrowRight') setX(v=>Math.min(95,v+5)); }}
      style={{ '--x': x+'%' }}>
      <div className="slider-before">
        <p style={{ fontFamily:'var(--mono)', fontSize:13, color:'var(--muted)', lineHeight:1.6 }}>
          <strong style={{ color:'var(--ink2)', display:'block', marginBottom:8 }}>{t.clientBrief}</strong>
          {LAB_BEFORE}
        </p>
      </div>
      <div className="slider-after" style={{ clipPath:`inset(0 0 0 ${x}%)` }}>
        <p style={{ fontFamily:'var(--mono)', fontSize:13, color:'var(--ink)', lineHeight:1.6 }}>
          <strong style={{ color:'var(--red)', display:'block', marginBottom:8 }}>{t.deliveredSystem}</strong>
          {LAB_AFTER}
        </p>
      </div>
      <div className="slider-handle" style={{ left: x+'%' }}>
        <div className="slider-knob">⇄</div>
      </div>
    </div>
  );
}

function Console() {
  const { motion } = useApp();
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState('cmd');
  const [text, setText] = useState('');
  const timerRef = useRef(null);

  useEffect(() => {
    if (!motion) { setText(CP[0][0]); return; }
    let charIdx = 0;
    const pair = CP[idx];
    const target = phase === 'cmd' ? pair[0] : pair[1];
    setText('');
    const type = () => {
      if (charIdx <= target.length) {
        setText(target.slice(0, charIdx++));
        timerRef.current = setTimeout(type, phase==='cmd' ? 42 : 18);
      } else {
        if (phase==='cmd') timerRef.current = setTimeout(()=>setPhase('result'), 400);
        else timerRef.current = setTimeout(()=>{ setIdx(v=>(v+1)%CP.length); setPhase('cmd'); }, 2800);
      }
    };
    type();
    return () => clearTimeout(timerRef.current);
  }, [idx, phase, motion]);

  return (
    <div className="console-wrap" aria-label="Console demonstration">
      <div className="console-line">
        <span className="console-prompt">$ </span>
        <span className="console-cmd">{phase==='cmd' ? text : CP[idx][0]}</span>
        {phase==='cmd' && <span style={{ borderLeft:'2px solid var(--red)', marginLeft:2 }} aria-hidden="true"/>}
      </div>
      {phase==='result' && (
        <div className="console-line"><span className="console-result">&gt; {text}</span></div>
      )}
    </div>
  );
}

export default function Lab() {
  const { t } = useApp();

  const caps = [
    { icon:'⚙', title: t.cap1Title, desc: t.cap1Desc },
    { icon:'📱', title: t.cap2Title, desc: t.cap2Desc },
    { icon:'☁', title: t.cap3Title, desc: t.cap3Desc },
  ];

  return (
    <section id="lab" aria-labelledby="lab-heading">
      <div className="container">
        <div className="lab-heading">
          <p className="kicker rv">{t.labKicker}</p>
          <h2 className="section-heading rv d1" id="lab-heading">
            {t.labHeading1}<span className="dot">.</span><br />{t.labHeading2}<span className="dot">.</span>
          </h2>
        </div>
        <p className="kicker rv" style={{ marginBottom:16 }}>{t.beforeAfterLabel}</p>
        <BeforeAfterSlider />
        <p className="kicker rv" style={{ marginBottom:16 }}>{t.consoleLabel}</p>
        <Console />
        <div className="cap-grid">
          {caps.map((c, i) => (
            <div className="cap-card rv" key={c.title} data-sw="box" style={{ transitionDelay:`${i*0.1}s` }}>
              <div className="cap-icon" aria-hidden="true">{c.icon}</div>
              <h3 className="cap-title" data-sw="text">{c.title}</h3>
              <p className="cap-desc" data-sw="text">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
