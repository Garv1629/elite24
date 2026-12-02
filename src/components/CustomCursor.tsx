import React, { useEffect, useRef, useState } from 'react';

const INTERACTIVE_SELECTOR = 'button, a, input, select, textarea, [role="button"], [data-cursor]';
const CURSOR_SRC = '/cursor.png';

export const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [imageReady, setImageReady] = useState(false);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setImageReady(true);
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !imageReady) return;

    const root = document.documentElement;
    const el = cursorRef.current;
    if (!el) return;

    root.classList.add('custom-cursor-active');

    let targetX = -200;
    let targetY = -200;
    let currentX = -200;
    let currentY = -200;
    let rafId: number | null = null;
    let touchHideTimer: ReturnType<typeof setTimeout> | null = null;
    let isTouchInput = false;
    let isVisible = false;

    const scheduleFrame = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(renderFrame);
    };

    const renderFrame = () => {
      rafId = null;

      if (isTouchInput) {
        currentX = targetX;
        currentY = targetY;
      } else {
        const dx = targetX - currentX;
        const dy = targetY - currentY;
        if (Math.abs(dx) < 0.25 && Math.abs(dy) < 0.25) {
          currentX = targetX;
          currentY = targetY;
        } else {
          // High-responsiveness lerp for smooth 60/120fps motion without float lag
          currentX += dx * 0.45;
          currentY += dy * 0.45;
          scheduleFrame();
        }
      }

      const offsetX = isTouchInput ? -22 : 2;
      const offsetY = isTouchInput ? -38 : 2;
      el.style.transform = `translate3d(${currentX + offsetX}px, ${currentY + offsetY}px, 0)`;
    };

    const showCursor = (x: number, y: number, touchMode: boolean) => {
      isTouchInput = touchMode;
      targetX = x;
      targetY = y;

      if (!isVisible) {
        currentX = x;
        currentY = y;
        isVisible = true;
        el.setAttribute('data-visible', 'true');
      }

      scheduleFrame();
    };

    const hideCursor = () => {
      isVisible = false;
      el.setAttribute('data-visible', 'false');
      el.removeAttribute('data-hovered');
      el.removeAttribute('data-pressed');
    };

    const clearTouchTimer = () => {
      if (touchHideTimer !== null) {
        clearTimeout(touchHideTimer);
        touchHideTimer = null;
      }
    };

    const scheduleTouchHide = () => {
      clearTouchTimer();
      touchHideTimer = setTimeout(() => {
        if (isTouchInput) {
          hideCursor();
        }
      }, 850);
    };

    const updateHoverState = (target: EventTarget | null) => {
      if (isTouchInput) {
        el.removeAttribute('data-hovered');
        return;
      }
      const node = target as Element | null;
      if (node && typeof node.closest === 'function' && node.closest(INTERACTIVE_SELECTOR)) {
        el.setAttribute('data-hovered', 'true');
      } else {
        el.removeAttribute('data-hovered');
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const touchMode = e.pointerType === 'touch';
      if (touchMode) {
        clearTouchTimer();
      }
      showCursor(e.clientX, e.clientY, touchMode);
      updateHoverState(e.target);
    };

    const handlePointerDown = (e: PointerEvent) => {
      const touchMode = e.pointerType === 'touch';
      clearTouchTimer();
      showCursor(e.clientX, e.clientY, touchMode);
      el.setAttribute('data-pressed', 'true');
      updateHoverState(e.target);
    };

    const handlePointerUp = (e: PointerEvent) => {
      el.removeAttribute('data-pressed');
      if (e.pointerType === 'touch') {
        scheduleTouchHide();
      }
    };

    // Fallback touch listeners for browsers/webviews with partial PointerEvent touch support
    const handleTouchStart = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      clearTouchTimer();
      showCursor(touch.clientX, touch.clientY, true);
      el.setAttribute('data-pressed', 'true');
    };

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      clearTouchTimer();
      showCursor(touch.clientX, touch.clientY, true);
    };

    const handleTouchEnd = () => {
      el.removeAttribute('data-pressed');
      scheduleTouchHide();
    };

    const handleMouseLeave = () => hideCursor();
    const handleWindowBlur = () => hideCursor();
    const handleVisibilityChange = () => {
      if (document.hidden) hideCursor();
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('pointercancel', handleTouchEnd, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('touchcancel', handleTouchEnd, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('blur', handleWindowBlur);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      root.classList.remove('custom-cursor-active');
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      clearTouchTimer();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handleTouchEnd);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('touchcancel', handleTouchEnd);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('blur', handleWindowBlur);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [imageReady]);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="png-custom-cursor"
    >
      <img
        ref={imgRef}
        src={CURSOR_SRC}
        alt=""
        draggable={false}
        decoding="async"
        onLoad={() => setImageReady(true)}
        onError={() => setImageReady(false)}
        className="png-custom-cursor__img"
      />
    </div>
  );
};
