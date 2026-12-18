import { useState } from 'react';
import { Reveal, RevealLines } from './Reveal';
import ContactForm from './ContactForm';
import Availability from './Availability';
import { siteConfig } from '../data/siteConfig';
import { links } from '../utils/links';

function CopyButton({ value, label }) {
  const [state, setState] = useState('idle'); // idle | done | failed
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setState('done');
    } catch {
      setState('failed');
    }
    setTimeout(() => setState('idle'), 2000);
  };
  return (
    <button type="button" className="copy" onClick={copy} aria-label={`Copy ${label}`}>
      <span aria-live="polite">{state === 'done' ? 'Copied' : state === 'failed' ? 'Select it' : 'Copy'}</span>
    </button>
  );
}

export default function Contact() {
  const { contactSection, location, availabilityNote, personalName } = siteConfig;

  const channels = [
    { label: 'WhatsApp', value: links.whatsappLabel, href: links.whatsapp(), external: true },
    {
      label: 'Email',
      value: siteConfig.email,
      href: links.mailto('Project enquiry — LOSERR EDIT'),
      copy: siteConfig.email,
    },
    { label: 'Instagram', value: links.instagramLabel, href: links.instagram, external: true },
    { label: 'YouTube', value: links.youtubeLabel, href: links.youtube, external: true },
    { label: 'Phone', value: links.phoneLabel, href: links.tel, copy: links.phoneLabel },
  ];

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <Reveal as="p" className="eyebrow">
          06 — Contact
        </Reveal>

        <RevealLines as="h2" id="contact-title" className="display contact__title" lines={contactSection.heading} />

        <div className="contact__grid">
          <div className="contact__side">
            <Reveal as="p" className="contact__sub serif" delay={150}>
              {contactSection.text}
            </Reveal>

            <Reveal className="contact__status" delay={200}>
              <Availability />
              {availabilityNote && <p className="contact__note">{availabilityNote}</p>}
            </Reveal>

            <Reveal className="contact__cta" delay={240}>
              <a className="btn btn--solid" href={links.whatsapp()} target="_blank" rel="noopener noreferrer">
                WhatsApp me <span className="btn__arrow" aria-hidden="true">↗</span>
              </a>
              <a className="btn btn--ghost" href={links.mailto('Project enquiry — LOSERR EDIT')}>
                Email me
              </a>
            </Reveal>

            <ul className="channels">
              {channels.map((c, i) => (
                <Reveal as="li" key={c.label} className="channels__item" delay={i * 70}>
                  <a
                    className={`channel${c.copy ? ' channel--copy' : ''}`}
                    href={c.href}
                    {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <span className="channel__label">{c.label}</span>
                    <span className="channel__value">{c.value}</span>
                    <span className="channel__arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                  {c.copy && <CopyButton value={c.copy} label={c.label.toLowerCase()} />}
                </Reveal>
              ))}
            </ul>

            <Reveal as="p" className="contact__loc" delay={200}>
              {personalName} · {location}
            </Reveal>
          </div>

          <Reveal className="contact__form" delay={200}>
            <div className="contact__panel">
              <p className="contact__panel-head">
                <span>Project enquiry</span>
                <span>Reply by email or WhatsApp</span>
              </p>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
