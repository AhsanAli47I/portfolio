import React from 'react';
import { Link, Mail, MessageCircle } from 'lucide-react';
import { useApp } from '../context.js';

export default function Footer() {
  const { site, t } = useApp();
  const { identity, contact, copyrightHolder } = site;
  const year = new Date().getFullYear();

  const socials = [
    contact.email    && { href:`mailto:${contact.email}`,  icon:<Mail size={16}/>,         label:'Email' },
    contact.linkedin && { href:contact.linkedin,            icon:<Link size={16}/>,         label:'LinkedIn', external:true },
    contact.whatsapp && { href:contact.whatsapp,            icon:<MessageCircle size={16}/>, label:'WhatsApp', external:true },
  ].filter(Boolean);

  const nameParts = identity.fullName.toUpperCase().split(' ');

  return (
    <footer id="footer" role="contentinfo">
      <div className="container">
        <p className="footer-name" aria-hidden="true">
          {nameParts.map((w, i) => (
            <span key={w}>{w}{i === nameParts.length - 1 ? <span className="dot">.</span> : ' '}</span>
          ))}
        </p>
        <div className="footer-bottom">
          <a href="#hero" className="footer-logo" aria-label="Back to top">
            {identity.displayName.replace('.','')}<span className="dot">.</span>
          </a>
          <p className="footer-copy">&copy; {year} {copyrightHolder}. {t.allRights}</p>
          <div className="footer-socials" aria-label="Social links">
            {socials.map(s => (
              <a key={s.label} href={s.href} className="footer-social" aria-label={s.label}
                {...(s.external ? { target:'_blank', rel:'noopener noreferrer' } : {})}>
                {s.icon}
              </a>
            ))}
          </div>
          <button className="back-top" onClick={() => window.scrollTo({ top:0, behavior:'smooth' })} aria-label="Back to top">
            {t.backTop}
          </button>
        </div>
      </div>
    </footer>
  );
}
