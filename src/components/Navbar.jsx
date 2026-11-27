import { useEffect, useRef, useState } from "react";
import { navItems } from "../data/portfolioData";
import { ArrowLeftIcon, ArrowUpRightIcon, CloseIcon, MenuIcon } from "./Icons";

/**
 * Sticky glass navigation bar with scroll progress indicator and active section tracking.
 */
export function Navbar({ isDetailPage = false, activeSection = "home", onNavigateHome }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progressBarRef = useRef(null);
  const navRef = useRef(null);

  useEffect(() => {
    let rafId = null;

    const updateScrollState = () => {
      rafId = null;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;

      setScrolled(scrollTop > 18);
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScrollState);
      }
    };

    updateScrollState();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [isDetailPage]);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    const onPointerDown = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  const portfolioUrl = import.meta.env.BASE_URL;

  const handleBrandClick = (event) => {
    setMenuOpen(false);
    if (isDetailPage && onNavigateHome) {
      event.preventDefault();
      onNavigateHome();
    }
  };

  return (
    <header
      ref={navRef}
      className={`navbar${scrolled ? " is-scrolled" : ""}${
        isDetailPage ? " project-page-navbar" : ""
      }`}
    >
      <div className="scroll-progress-track" aria-hidden="true">
        <div ref={progressBarRef} className="scroll-progress-bar" />
      </div>

      <a
        className="brand"
        href={isDetailPage ? portfolioUrl : "#home"}
        onClick={handleBrandClick}
      >
        MF<span>.</span>
      </a>

      {isDetailPage ? (
        <a
          className="project-back-link"
          href={portfolioUrl}
          onClick={(event) => {
            if (onNavigateHome) {
              event.preventDefault();
              onNavigateHome({ scrollToProjects: true });
            }
          }}
        >
          <ArrowLeftIcon size={16} />
          <span>Kembali ke Portofolio</span>
        </a>
      ) : (
        <>
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
          >
            {menuOpen ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
          </button>

          <nav
            id="primary-navigation"
            className={menuOpen ? "nav-links open" : "nav-links"}
            aria-label="Navigasi utama"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={isActive ? "nav-item is-active" : "nav-item"}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              className="nav-cta"
              href="#contact"
              onClick={() => setMenuOpen(false)}
            >
              <span>Hubungi Saya</span>
              <ArrowUpRightIcon size={15} />
            </a>
          </nav>
        </>
      )}
    </header>
  );
}
