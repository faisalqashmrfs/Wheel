import { useState, useEffect } from 'react';

function useMatchScreenSize(minWidth: number): boolean {
  const [matches, setMatches] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia(`(min-width: ${minWidth}px)`).matches;
    }
    return false;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia(`(min-width: ${minWidth}px)`);

    const handler = (event: MediaQueryListEvent) => {
      setMatches(event.matches);
    };


    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handler);
    } else {
      // دعم للمتصفحات القديمة
      mediaQuery.addListener(handler);
    }

    setMatches(mediaQuery.matches);

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', handler);
      } else {
        mediaQuery.removeListener(handler);
      }
    };
  }, [minWidth]);

  return matches;
}

export default useMatchScreenSize;
