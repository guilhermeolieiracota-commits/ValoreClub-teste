import React, { useState, useEffect, useRef, useCallback } from 'react';

// Manages slide-like transitions between steps
export const SlideTransition = ({ stepIndex, direction, children }) => {
  const [displayChildren, setDisplayChildren] = useState(children);
  const [animClass, setAnimClass] = useState('slide-active');
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      setDisplayChildren(children);
      return;
    }
    // Exit old
    setAnimClass(direction === 'forward' ? 'slide-exit-left' : 'slide-exit-right');
    const t = setTimeout(() => {
      setDisplayChildren(children);
      setAnimClass(direction === 'forward' ? 'slide-enter-right' : 'slide-enter-left');
      const t2 = setTimeout(() => setAnimClass('slide-active'), 20);
      return () => clearTimeout(t2);
    }, 280);
    return () => clearTimeout(t);
  }, [stepIndex]); // eslint-disable-line react-hooks/exhaustive-deps

  return <div className={`slide-container ${animClass}`}>{displayChildren}</div>;
};

// Hook for detecting swipe gestures
export const useSwipe = (onSwipeLeft, onSwipeRight) => {
  const touchStart = useRef({ x: 0, y: 0 });
  const touchEnd = useRef({ x: 0, y: 0 });
  const minSwipe = 50;

  const onTouchStart = useCallback((e) => {
    touchStart.current = { x: e.targetTouches[0].clientX, y: e.targetTouches[0].clientY };
    touchEnd.current = { x: e.targetTouches[0].clientX, y: e.targetTouches[0].clientY };
  }, []);

  const onTouchMove = useCallback((e) => {
    touchEnd.current = { x: e.targetTouches[0].clientX, y: e.targetTouches[0].clientY };
  }, []);

  const onTouchEnd = useCallback(() => {
    const dx = touchStart.current.x - touchEnd.current.x;
    const dy = Math.abs(touchStart.current.y - touchEnd.current.y);
    // Only trigger horizontal swipe if horizontal distance > vertical (avoid interfering with scroll)
    if (Math.abs(dx) > minSwipe && Math.abs(dx) > dy) {
      if (dx > 0) onSwipeLeft();  // swipe left = next
      else onSwipeRight();         // swipe right = back
    }
  }, [onSwipeLeft, onSwipeRight]);

  return { onTouchStart, onTouchMove, onTouchEnd };
};
