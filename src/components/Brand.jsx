import useAssetExists from '../hooks/useAssetExists';
import { asset } from '../utils/asset';
import { siteConfig } from '../data/siteConfig';

// Shows public/logo.png when it exists, otherwise the text wordmark.
export default function Brand({ className = '' }) {
  const logoUrl = asset(siteConfig.media.logo);
  const hasLogo = useAssetExists(logoUrl, 'image');
  const [first, ...rest] = siteConfig.brandName.split(' ');

  if (hasLogo) {
    return <img className={`brand-logo ${className}`} src={logoUrl} alt={siteConfig.brandName} height="28" />;
  }
  return (
    <span className={`brand-text ${className}`}>
      {first} {rest.length > 0 && <span>{rest.join(' ')}</span>}
    </span>
  );
}
