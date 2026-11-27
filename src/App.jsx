import { Suspense, lazy, useEffect, useState } from "react";
import "./App.css";
import { AboutSection } from "./components/AboutSection";
import { AmbientBackdrop } from "./components/AmbientBackdrop";
import { ContactSection, Footer } from "./components/ContactSection";
import { HeroSection } from "./components/HeroSection";
import { Navbar } from "./components/Navbar";
import { ProjectsSection } from "./components/ProjectsSection";
import { SkillsSection } from "./components/SkillsSection";
import { projects } from "./data/portfolioData";
import { initScrollScrub } from "./utils/scrollScrub";

const ProjectDetailPage = lazy(() =>
  import("./components/ProjectDetailPage").then((module) => ({
    default: module.ProjectDetailPage,
  }))
);

const DEFAULT_TITLE = "Muhammad Fadhil | Web Developer";

function getProjectSlugFromUrl() {
  return new URLSearchParams(window.location.search).get("project");
}

function App() {
  const [projectSlug, setProjectSlug] = useState(getProjectSlugFromUrl);
  const [activeSection, setActiveSection] = useState("home");
  const [hasIntro] = useState(() => !getProjectSlugFromUrl());

  useEffect(() => {
    const onPopState = () => {
      setProjectSlug(getProjectSlugFromUrl());
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    if (!projectSlug) {
      document.title = DEFAULT_TITLE;
      return;
    }
    const currentProject = projects.find((item) => item.slug === projectSlug);
    document.title = currentProject
      ? `${currentProject.title} | Muhammad Fadhil`
      : "Proyek Tidak Ditemukan | Muhammad Fadhil";
  }, [projectSlug]);

  useEffect(() => {
    const cleanupScrub = initScrollScrub();
    return cleanupScrub;
  }, [projectSlug]);

  useEffect(() => {
    const elements = document.querySelectorAll(
      "main > section:not(.hero), .scroll-reveal"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    elements.forEach((element) => {
      element.classList.add("scroll-reveal");
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [projectSlug]);

  useEffect(() => {
    if (projectSlug) return undefined;

    const sections = document.querySelectorAll("[data-observe-section]");
    if (!sections.length) return undefined;

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const name = entry.target.getAttribute("data-observe-section");
            if (name) setActiveSection(name);
          }
        });
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.01 }
    );

    sections.forEach((section) => sectionObserver.observe(section));
    return () => sectionObserver.disconnect();
  }, [projectSlug]);

  const navigateToProject = (slug) => {
    const nextUrl = `${import.meta.env.BASE_URL}?project=${encodeURIComponent(slug)}`;
    window.history.pushState({ projectSlug: slug }, "", nextUrl);
    setProjectSlug(slug);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const navigateHome = ({ scrollToProjects = false } = {}) => {
    const nextUrl = import.meta.env.BASE_URL;
    window.history.pushState({}, "", nextUrl);
    setProjectSlug(null);
    window.requestAnimationFrame(() => {
      if (scrollToProjects) {
        document.getElementById("projects")?.scrollIntoView({ behavior: "instant" });
      } else {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    });
  };

  if (projectSlug) {
    const project = projects.find((item) => item.slug === projectSlug);
    return (
      <Suspense fallback={<div className="route-loading" aria-busy="true" />}>
        <ProjectDetailPage
          key={projectSlug}
          project={project}
          onNavigateHome={navigateHome}
          onSelectProject={navigateToProject}
        />
      </Suspense>
    );
  }

  return (
    <>
      <AmbientBackdrop />
      <a className="skip-link" href="#main-content">
        Lewati ke konten utama
      </a>

      {hasIntro && (
        <div className="page-intro" aria-hidden="true">
          <div className="page-intro-veil">
            <div className="page-intro-glow" />
          </div>
          <div className="page-intro-accent" />
          <div className="page-intro-inner">
            <span className="page-intro-tag">PORTOFOLIO · 2026</span>
            <div className="page-intro-name">
              <span className="intro-word-mask">
                <span className="intro-word intro-word-first">Muhammad</span>
              </span>
              <span className="intro-word-mask">
                <span className="intro-word intro-word-last">Fadhil</span>
              </span>
            </div>
            <div className="page-intro-line" />
            <span className="page-intro-role">Web Developer · API · Automasi</span>
          </div>
        </div>
      )}

      <Navbar activeSection={activeSection} />

      <main
        id="main-content"
        tabIndex={-1}
        style={{ "--hero-base-delay": hasIntro ? "1320ms" : "0ms" }}
      >
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection onSelectProject={navigateToProject} />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}

export default App;
