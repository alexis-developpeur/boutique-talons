import { useEffect, useRef, useState } from 'react';

export default function useScrollReveal() {
  const elementRef = useRef(null);
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    return prefersReducedMotion || !('IntersectionObserver' in window);
  });

  useEffect(() => {
    if (isVisible) return undefined;

    const element = elementRef.current;
    if (!element) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(entry.target);
      }
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px',
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, [isVisible]);

  return [elementRef, isVisible];
}
