import { useEffect, useRef, useState } from 'react';
import { siteConfig } from '../data/siteConfig';
import { links } from '../utils/links';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const rules = {
  name: (v) => (v.trim().length < 2 ? 'Please enter your name.' : ''),
  email: (v) =>
    !v.trim()
      ? 'Please enter your email address.'
      : !EMAIL_RE.test(v.trim())
        ? "That email address doesn't look right."
        : '',
  message: (v) => (v.trim().length < 10 ? 'Please tell me a little more (at least 10 characters).' : ''),
};

const FIELD_ORDER = ['name', 'email', 'message'];
const projectTypes = [...siteConfig.services.map((s) => s.title), 'Something else'];

export default function ContactForm() {
  const [values, setValues] = useState({ name: '', email: '', type: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ kind: 'idle' }); // idle | sending | ready | sent | error
  const [copied, setCopied] = useState('');
  const statusRef = useRef(null);

  // Clicking "Enquire" on a service preselects it here.
  useEffect(() => {
    const onPrefill = (e) => setValues((v) => ({ ...v, type: e.detail }));
    window.addEventListener('prefill-service', onPrefill);
    return () => window.removeEventListener('prefill-service', onPrefill);
  }, []);

  const set = (key) => (e) => {
    const value = e.target.value;
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: rules[key] ? rules[key](value) : '' }));
  };

  const blur = (key) => () => {
    if (rules[key]) setErrors((er) => ({ ...er, [key]: rules[key](values[key]) }));
  };

  const compose = () => {
    const subject = `Project enquiry from ${values.name.trim()}`;
    const body = [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      `Project type: ${values.type || 'Not specified'}`,
      '',
      values.message.trim(),
    ].join('\n');
    return { subject, body };
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const next = {};
    FIELD_ORDER.forEach((k) => {
      const msg = rules[k](values[k]);
      if (msg) next[k] = msg;
    });
    setErrors(next);
    const firstBad = FIELD_ORDER.find((k) => next[k]);
    if (firstBad) {
      document.getElementById(`cf-${firstBad}`)?.focus();
      return;
    }

    const { subject, body } = compose();

    if (siteConfig.formEndpoint) {
      setStatus({ kind: 'sending' });
      try {
        const res = await fetch(siteConfig.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name: values.name, email: values.email, type: values.type, message: values.message }),
        });
        if (!res.ok) throw new Error('bad response');
        setStatus({ kind: 'sent' });
        setValues({ name: '', email: '', type: '', message: '' });
      } catch {
        setStatus({ kind: 'error' });
      }
    } else {
      setStatus({ kind: 'ready', subject, body });
    }
    setTimeout(() => statusRef.current?.focus(), 50);
  };

  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied('Copied to clipboard.');
    } catch {
      setCopied('Copy was blocked. Select the message above and copy it manually.');
    }
  };

  const reset = () => {
    setStatus({ kind: 'idle' });
    setCopied('');
  };

  if (status.kind === 'ready') {
    return (
      <div className="form-status" tabIndex={-1} ref={statusRef} aria-live="polite">
        <p className="eyebrow">Message ready</p>
        <h3 className="form-status__title">Choose how to send it.</h3>
        <pre className="form-status__msg">{status.body}</pre>
        <div className="form-status__actions">
          <a className="btn btn--solid" href={links.mailto(status.subject, status.body)}>
            Send by email
          </a>
          <a className="btn btn--ghost" href={links.whatsapp(status.body)} target="_blank" rel="noopener noreferrer">
            Send on WhatsApp
          </a>
          <button type="button" className="btn btn--ghost" onClick={() => copy(status.body)}>
            Copy message
          </button>
        </div>
        {copied && <p className="form-status__note">{copied}</p>}
        <button type="button" className="form-status__back" onClick={reset}>
          ← Edit message
        </button>
      </div>
    );
  }

  if (status.kind === 'sent') {
    return (
      <div className="form-status" tabIndex={-1} ref={statusRef} aria-live="polite">
        <p className="eyebrow">Sent</p>
        <h3 className="form-status__title">Thank you. Your message has been sent.</h3>
        <button type="button" className="form-status__back" onClick={reset}>
          ← Send another message
        </button>
      </div>
    );
  }

  const errCount = Object.values(errors).filter(Boolean).length;

  return (
    <form className="form" onSubmit={onSubmit} noValidate aria-label="Contact form">
      {errCount > 0 && (
        <p className="form__alert" role="alert">
          Please fix {errCount === 1 ? 'the highlighted field' : `${errCount} highlighted fields`}.
        </p>
      )}

      <div className="field">
        <label htmlFor="cf-name">Your name</label>
        <input
          id="cf-name"
          name="name"
          type="text"
          autoComplete="name"
          value={values.name}
          onChange={set('name')}
          onBlur={blur('name')}
          aria-invalid={errors.name ? 'true' : undefined}
          aria-describedby={errors.name ? 'cf-name-err' : undefined}
          required
        />
        {errors.name && (
          <p className="field__err" id="cf-name-err">
            {errors.name}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="cf-email">Email address</label>
        <input
          id="cf-email"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={set('email')}
          onBlur={blur('email')}
          aria-invalid={errors.email ? 'true' : undefined}
          aria-describedby={errors.email ? 'cf-email-err' : undefined}
          required
        />
        {errors.email && (
          <p className="field__err" id="cf-email-err">
            {errors.email}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="cf-type">Project type</label>
        <select id="cf-type" name="type" value={values.type} onChange={set('type')}>
          <option value="">Select (optional)</option>
          {projectTypes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="cf-message">Your message</label>
        <textarea
          id="cf-message"
          name="message"
          rows="5"
          value={values.message}
          onChange={set('message')}
          onBlur={blur('message')}
          aria-invalid={errors.message ? 'true' : undefined}
          aria-describedby={errors.message ? 'cf-message-err' : undefined}
          required
        />
        {errors.message && (
          <p className="field__err" id="cf-message-err">
            {errors.message}
          </p>
        )}
      </div>

      {status.kind === 'error' && (
        <p className="form__alert" role="alert" ref={statusRef} tabIndex={-1}>
          Something went wrong sending your message. Please email {siteConfig.email} or message on WhatsApp.
        </p>
      )}

      <button type="submit" className="btn btn--solid btn--lg form__submit" disabled={status.kind === 'sending'}>
        {status.kind === 'sending' ? 'Sending…' : 'Send message'} <span className="btn__arrow" aria-hidden="true">↗</span>
      </button>
    </form>
  );
}
