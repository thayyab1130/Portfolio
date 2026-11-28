import { useState, useEffect } from 'react';

/**
 * Returns `true` after the component has mounted.
 * Used to trigger entrance animations that should fire on page load,
 * not on scroll (like the Hero section choreography).
 */
export function useMount() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Small rAF delay so the browser has painted the initial (hidden) state
    // before we flip to visible — prevents the flash-of-visible-content.
    const raf = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  return mounted;
}
