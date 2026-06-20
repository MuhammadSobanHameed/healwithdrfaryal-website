import { useEffect } from 'react';
import { useLocation } from 'react-router';

// Resets scroll position on route change. 'instant' overrides the global
// `scroll-behavior: smooth` so new pages never animate from mid-scroll.
export function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}
