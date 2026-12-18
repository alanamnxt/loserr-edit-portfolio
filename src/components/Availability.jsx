import { siteConfig } from '../data/siteConfig';
import { availabilityLabels } from '../utils/links';

export default function Availability({ className = '' }) {
  const status = availabilityLabels[siteConfig.availability] ? siteConfig.availability : 'available';
  return (
    <p className={`avail avail--${status} ${className}`} role="status">
      <span className="avail__dot" aria-hidden="true" />
      <span>{availabilityLabels[status]}</span>
    </p>
  );
}
