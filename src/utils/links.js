// Builds every contact link and label from siteConfig, so details are entered once.
import { siteConfig as c } from '../data/siteConfig';

const digits = (s) => String(s || '').replace(/\D/g, '');

const lastSegment = (url) => {
  try {
    return new URL(url).pathname.split('/').filter(Boolean).pop() || '';
  } catch {
    return '';
  }
};
const handleOf = (url) => {
  const s = lastSegment(url);
  return s ? (s.startsWith('@') ? s : `@${s}`) : url;
};

const samePhone = digits(c.phone) === digits(c.whatsappNumber);

export const links = {
  tel: `tel:+${digits(c.phone)}`,
  phoneLabel: c.phone,
  whatsapp: (text) =>
    `https://wa.me/${digits(c.whatsappNumber)}${text ? `?text=${encodeURIComponent(text)}` : ''}`,
  whatsappLabel: samePhone ? c.phone : `+${digits(c.whatsappNumber)}`,
  mailto: (subject, body) => {
    const q = [];
    if (subject) q.push(`subject=${encodeURIComponent(subject)}`);
    if (body) q.push(`body=${encodeURIComponent(body)}`);
    return `mailto:${c.email}${q.length ? `?${q.join('&')}` : ''}`;
  },
  instagram: c.instagramUrl,
  instagramLabel: handleOf(c.instagramUrl),
  youtube: c.youtubeUrl,
  youtubeLabel: handleOf(c.youtubeUrl),
};

export const availabilityLabels = {
  available: 'Available for new projects',
  limited: 'Limited availability',
  booked: 'Currently booked',
};
