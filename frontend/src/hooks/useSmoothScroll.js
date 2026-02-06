import { useCallback } from 'react';

/**
 * Hook pour un défilement fluide vers les éléments
 */
export const useSmoothScroll = (offset = 80) => {
  const scrollTo = useCallback((target, customOffset) => {
    let element = null;
    const scrollOffset = customOffset ?? offset;

    if (typeof target === 'string') {
      // ID selector
      element = document.querySelector(target);
    } else if (target instanceof Element) {
      element = target;
    }

    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - scrollOffset;
      window.scrollTo({
        top,
        behavior: 'smooth',
      });
    }
  }, [offset]);

  const scrollToTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }, []);

  const scrollToBottom = useCallback(() => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: 'smooth',
    });
  }, []);

  return { scrollTo, scrollToTop, scrollToBottom };
};

export default useSmoothScroll;
