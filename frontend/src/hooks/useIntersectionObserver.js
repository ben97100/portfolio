import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * Hook pour observer l'intersection d'éléments
 */
export const useIntersectionObserver = (options = {}) => {
  const {
    threshold = 0,
    root = null,
    rootMargin = '0px',
    freezeOnceVisible = false,
  } = options;

  const ref = useRef(null);
  const [entry, setEntry] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  const frozen = useRef(false);

  const updateEntry = useCallback(([entry]) => {
    if (frozen.current) return;
    
    setEntry(entry);
    setIsVisible(entry.isIntersecting);
    
    if (freezeOnceVisible && entry.isIntersecting) {
      frozen.current = true;
    }
  }, [freezeOnceVisible]);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(updateEntry, {
      threshold,
      root,
      rootMargin,
    });

    observer.observe(node);

    return () => observer.disconnect();
  }, [threshold, root, rootMargin, updateEntry]);

  return { ref, entry, isVisible };
};

/**
 * Hook pour observer plusieurs éléments
 */
export const useIntersectionObserverMultiple = (count, options = {}) => {
  const {
    threshold = 0,
    root = null,
    rootMargin = '0px',
    staggerDelay = 100,
  } = options;

  const refs = useRef([]);
  const [visibleItems, setVisibleItems] = useState(new Set());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = refs.current.indexOf(entry.target);
          if (index === -1) return;

          if (entry.isIntersecting) {
            setTimeout(() => {
              setVisibleItems((prev) => new Set([...prev, index]));
            }, index * staggerDelay);
          }
        });
      },
      { threshold, root, rootMargin }
    );

    refs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, [count, threshold, root, rootMargin, staggerDelay]);

  const setRef = useCallback((index) => (el) => {
    refs.current[index] = el;
  }, []);

  const isVisible = useCallback((index) => visibleItems.has(index), [visibleItems]);

  return { setRef, isVisible, visibleItems };
};

export default useIntersectionObserver;
