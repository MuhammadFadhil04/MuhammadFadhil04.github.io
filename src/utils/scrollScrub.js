/**
 * Position-driven scroll scrub using IntersectionObserver-cached targets and batched DOM reads/writes.
 */
export function initScrollScrub() {
  if (typeof window === "undefined") return () => {};

  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const root = document.documentElement;
  const visibleViewports = new Set();
  let rafId = null;
  let io = null;

  const resetScrub = () => {
    root.style.setProperty("--hero-scroll", "0");
    document.querySelectorAll(".project-browser-viewport").forEach((el) => {
      el.style.setProperty("--card-parallax", "0");
    });
  };

  const observeViewports = () => {
    if (io) io.disconnect();
    visibleViewports.clear();

    io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleViewports.add(entry.target);
          } else {
            visibleViewports.delete(entry.target);
          }
        });
      },
      { rootMargin: "80px 0px" }
    );

    document.querySelectorAll(".project-browser-viewport").forEach((el) => {
      io.observe(el);
    });
  };

  const updateScrub = () => {
    rafId = null;
    if (motionQuery.matches) {
      resetScrub();
      return;
    }

    const vh = window.innerHeight || 800;
    const scrollY = window.scrollY || 0;
    const heroProgress = Math.min(Math.max(scrollY / (vh * 0.85), 0), 1.2);

    // Batch all layout reads before any style writes to avoid layout thrashing.
    const updates = [];
    visibleViewports.forEach((viewport) => {
      const rect = viewport.getBoundingClientRect();
      const centerOffset = (rect.top + rect.height * 0.5 - vh * 0.5) / (vh * 0.58);
      const clamped = Math.min(Math.max(centerOffset, -1), 1);
      updates.push([viewport, clamped.toFixed(4)]);
    });

    root.style.setProperty("--hero-scroll", heroProgress.toFixed(4));
    for (let i = 0; i < updates.length; i += 1) {
      updates[i][0].style.setProperty("--card-parallax", updates[i][1]);
    }
  };

  const scheduleUpdate = () => {
    if (rafId === null) {
      rafId = window.requestAnimationFrame(updateScrub);
    }
  };

  const onRefresh = () => {
    observeViewports();
    scheduleUpdate();
  };

  const onMotionChange = () => {
    if (motionQuery.matches) {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      resetScrub();
    } else {
      onRefresh();
    }
  };

  onRefresh();
  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate, { passive: true });
  window.addEventListener("portfolio:scrub-refresh", onRefresh);
  motionQuery.addEventListener("change", onMotionChange);

  return () => {
    if (io) io.disconnect();
    visibleViewports.clear();
    window.removeEventListener("scroll", scheduleUpdate);
    window.removeEventListener("resize", scheduleUpdate);
    window.removeEventListener("portfolio:scrub-refresh", onRefresh);
    motionQuery.removeEventListener("change", onMotionChange);
    if (rafId !== null) window.cancelAnimationFrame(rafId);
    resetScrub();
  };
}
