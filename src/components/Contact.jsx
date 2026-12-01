import React, { useState } from 'react';
import { Mail, MessageCircle, MapPin, Link } from 'lucide-react';
import { useApp } from '../context.js';
import { BRIEF } from '../data/profile.js';

function AccordionContact({ title, children }) {
  const [open, setOpen] = useState(false);
  const id = title.replace(/\s/g, '-').toLowerCase();
  return (
    <div className="accordion-item">
      <h3>
        <button className="accordion-btn" aria-expanded={open} aria-controls={id} onClick={() => setOpen(v => !v)}>
          <span className="accordion-title" style={{ fontSize:18 }}>{title}</span>
          <span className="accordion-icon" aria-hidden="true">+</span>
        </button>
      </h3>
      <div id={id} className={`accordion-panel${open ? ' open' : ''}`}>
        <div className="accordion-body">{children}</div>
      </div>
    </div>
  );
}

export default function Contact() {
  const { site, t } = useApp();
  const { contact, identity } = site;

  const rows = [
    contact.email    && { icon:<Mail size={16}/>,         label: t.emailLabel,    value:<a href={`mailto:${contact.email}`}>{contact.email}</a> },
    contact.linkedin && { icon:<Link size={16}/>,         label: t.linkedinLabel, value:<a href={contact.linkedin} target="_blank" rel="noopener noreferrer">{t.linkedinLabel}</a> },
    contact.whatsapp && { icon:<MessageCircle size={16}/>, label: t.whatsappLabel, value:<a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">+92 319 709 9286</a> },
    identity.showLocation && { icon:<MapPin size={16}/>,  label: t.locationLabel,  value: identity.location },
  ].filter(Boolean);

  return (
    <section id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <p className="kicker rv">{t.contactKicker}</p>
        <div className="contact-grid">
          <div>
            <h2 className="contact-heading rv d1" id="contact-heading" data-sw="text">
              {t.contactHeading1}<br />
              {contact.email
                ? <a href={`mailto:${contact.email}`}>{t.contactHeading2}<span className="dot">.</span></a>
                : <>{t.contactHeading2}<span className="dot">.</span></>
              }
            </h2>
            <div className="contact-rows rv d2">
              {rows.map((r, i) => (
                <div className="contact-row" key={i} data-sw="box">
                  <div className="contact-icon" aria-hidden="true">{r.icon}</div>
                  <div>
                    <p className="contact-row-label">{r.label}</p>
                    <div className="contact-row-value">{r.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rv d2">
            <div className="contact-accordions">
              <AccordionContact title={t.briefTitle}>
                <p style={{ fontSize:14, color:'var(--ink2)', lineHeight:1.7, marginBottom:14 }}>{BRIEF.text}</p>
                <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
                  {BRIEF.tags.map(tag => (
                    <span key={tag} style={{ padding:'3px 10px', background:'var(--bg3)', border:'1px solid var(--line)', color:'var(--muted)', fontSize:10, fontWeight:600, letterSpacing:'.04em', borderRadius:2 }}>{tag}</span>
                  ))}
                </div>
              </AccordionContact>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
