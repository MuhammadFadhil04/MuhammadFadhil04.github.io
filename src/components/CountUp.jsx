import { useEffect, useRef, useState } from "react";

/**
 * Animates a numeric readout once when entering the viewport, respecting reduced-motion preferences.
 */
export function CountUp({ target, decimals = 0, decimalSeparator = ",", duration = 850 }) {
  const ref = useRef(null);
  const [displayValue, setDisplayValue] = useState(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return target;
    }
    return 0;
  });

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = null;
    let started = false;

    const startCount = () => {
      if (started) return;
      started = true;

      if (motionQuery.matches) {
        rafId = window.requestAnimationFrame(() => {
          setDisplayValue(target);
          rafId = null;
        });
        return;
      }

      const startTime = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        setDisplayValue(target * eased);

        if (progress < 1) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          setDisplayValue(target);
          rafId = null;
        }
      };

      rafId = window.requestAnimationFrame(tick);
    };

    const onMotionChange = () => {
      if (motionQuery.matches) {
        if (rafId !== null) window.cancelAnimationFrame(rafId);
        rafId = window.requestAnimationFrame(() => {
          setDisplayValue(target);
          rafId = null;
        });
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          startCount();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      observer.disconnect();
      motionQuery.removeEventListener("change", onMotionChange);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [target, duration]);

  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals).replace(".", decimalSeparator)
      : Math.round(displayValue).toString();

  return <span ref={ref}>{formatted}</span>;
}
