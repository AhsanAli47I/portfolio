import React from 'react';
import { useApp } from '../context.js';

export default function Ways() {
  const { t } = useApp();

  const ways = [
    { num:'01', title: t.way1Title, text: t.way1Text, link: { label: t.way1Link, href:'#work' } },
    { num:'02', title: t.way2Title, text: t.way2Text, link: { label: t.way2Link, href:'#contact' } },
  ];

  return (
    <section id="ways" aria-labelledby="ways-heading">
      <div className="container">
        <p className="kicker rv" style={{ marginBottom:16 }}>{t.waysKicker}</p>
        <h2 className="section-heading rv d1" id="ways-heading" style={{ marginBottom:40 }}>
          {t.waysHeading}<span className="dot">.</span>
        </h2>
      </div>
      <div className="container">
        <div className="ways-grid">
          {ways.map(w => (
            <article className="way-card rv" key={w.num} data-sw="box">
              <div className="way-num" aria-hidden="true">{w.num}</div>
              <h3 className="way-title" data-sw="text">{w.title}</h3>
              <p className="way-text" data-sw="text">{w.text}</p>
              <a href={w.link.href} className="way-link">{w.link.label} &rarr;</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
