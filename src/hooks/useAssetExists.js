import { useEffect, useState } from 'react';

// Checks whether a file in /public really exists (and is the right kind of file).
// Dev servers and some hosts answer missing files with index.html, so we check
// the content-type instead of trusting the status code alone.
// Result is cached so each file is only checked once per visit.
const cache = new Map();

export default function useAssetExists(url, kind = 'video') {
  const [exists, setExists] = useState(() => (url && cache.has(url) ? cache.get(url) : null));

  useEffect(() => {
    if (!url) {
      setExists(false);
      return undefined;
    }
    if (cache.has(url)) {
      setExists(cache.get(url));
      return undefined;
    }
    let cancelled = false;
    fetch(url, { method: 'HEAD' })
      .then((res) => {
        const type = res.headers.get('content-type') || '';
        const ok = res.ok && type.startsWith(`${kind}/`);
        cache.set(url, ok);
        if (!cancelled) setExists(ok);
      })
      .catch(() => {
        cache.set(url, false);
        if (!cancelled) setExists(false);
      });
    return () => {
      cancelled = true;
    };
  }, [url, kind]);

  return exists;
}
