import { useEffect, useRef, useState } from "react";
import { projects, toOptimizedWebp } from "../data/portfolioData";
import { updatePointerGlow } from "../utils/pointerGlow";
import { AmbientBackdrop } from "./AmbientBackdrop";
import { Footer } from "./ContactSection";
import {
  ArrowLeftIcon,
  ArrowUpRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  ExpandIcon,
  ImageIcon,
} from "./Icons";
import { Navbar } from "./Navbar";

/**
 * Interactive detail view for a single portfolio project with case study, lightbox gallery, and next/prev navigation.
 */
export function ProjectDetailPage({ project, onNavigateHome, onSelectProject }) {
  const portfolioUrl = import.meta.env.BASE_URL;
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const closeButtonRef = useRef(null);
  const lastTriggerRef = useRef(null);

  const images = project?.images || [];
  const isLightboxOpen = lightboxIndex !== null && images.length > 0;

  useEffect(() => {
    if (!isLightboxOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setLightboxIndex(null);
      } else if (event.key === "ArrowRight" && images.length > 1) {
        setLightboxIndex((current) => (current + 1) % images.length);
      } else if (event.key === "ArrowLeft" && images.length > 1) {
        setLightboxIndex((current) => (current - 1 + images.length) % images.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [isLightboxOpen, images.length]);

  const openLightbox = (index, triggerElement) => {
    lastTriggerRef.current = triggerElement;
    setLightboxIndex(index);
  };

  if (!project) {
    return (
      <>
        <AmbientBackdrop />
        <a className="skip-link" href="#main-content">
          Lewati ke konten utama
        </a>
        <Navbar isDetailPage onNavigateHome={onNavigateHome} />
        <main
          id="main-content"
          className="project-detail-page project-not-found"
          tabIndex={-1}
        >
          <p className="eyebrow">PROYEK TIDAK DITEMUKAN</p>
          <h1>Halaman proyek tidak tersedia.</h1>
          <a
            className="button button-primary"
            href={portfolioUrl}
            onClick={(event) => {
              if (onNavigateHome) {
                event.preventDefault();
                onNavigateHome();
              }
            }}
          >
            <ArrowLeftIcon size={16} />
            <span>Kembali ke Portofolio</span>
          </a>
        </main>
        <Footer showTopButton={false} />
      </>
    );
  }

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < projects.length - 1
      ? projects[currentIndex + 1]
      : null;

  const handleProjectSwitch = (event, slug) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    if (onSelectProject) {
      event.preventDefault();
      onSelectProject(slug);
    }
  };

  const activeImage = isLightboxOpen ? images[lightboxIndex] : null;

  return (
    <>
      <AmbientBackdrop />
      <a className="skip-link" href="#main-content">
        Lewati ke konten utama
      </a>
      <Navbar isDetailPage onNavigateHome={onNavigateHome} />

      <main id="main-content" className="project-detail-page" tabIndex={-1}>
        <div className="project-detail-heading hero-stagger" style={{ "--stagger": "0ms" }}>
          <p className="eyebrow tabular-nums">
            {project.number} / {project.category}
          </p>
          <h1>{project.title}</h1>
          <p className="project-detail-summary">{project.description}</p>
        </div>

        {project.caseStudy?.length > 0 && (
          <section className="project-case-study" aria-labelledby="case-study-title">
            <div className="project-case-study-heading">
              <p className="eyebrow">STUDI KASUS</p>
              <h2 id="case-study-title">Dari tantangan menuju solusi.</h2>
            </div>
            <div className="project-case-study-grid">
              {project.caseStudy.map((step, index) => (
                <article
                  className="bento-card project-case-study-card scroll-reveal"
                  key={step.title}
                  style={{ "--reveal-delay": `${index * 90}ms` }}
                  onPointerMove={(e) => updatePointerGlow(e)}
                >
                  <span className="project-case-study-step tabular-nums">
                    0{index + 1}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        <div className="project-detail-columns">
          <div className="project-detail-content">
            <section className="project-page-gallery" aria-labelledby="gallery-title">
              <div className="gallery-header">
                <h2 id="gallery-title">Galeri Proyek</h2>
                {images.length > 0 && (
                  <span className="gallery-count-pill tabular-nums">
                    <ImageIcon size={14} />
                    <span>{images.length} Tampilan</span>
                  </span>
                )}
              </div>

              {images.length > 0 ? (
                <div
                  className={`project-page-gallery-list${
                    images.length > 1 ? " is-bento-gallery" : ""
                  }`}
                >
                  {images.map((image, index) => (
                    <figure
                      className={`project-page-gallery-item${
                        index === 0 && images.length > 2 ? " is-lead-shot" : ""
                      }`}
                      key={image.src}
                    >
                      <button
                        type="button"
                        className="gallery-zoom-trigger"
                        onClick={(event) => openLightbox(index, event.currentTarget)}
                        aria-label={`Perbesar gambar: ${image.caption || image.alt}`}
                      >
                        <picture>
                          <source
                            srcSet={`${portfolioUrl}${toOptimizedWebp(image.src)}`}
                            type="image/webp"
                          />
                          <img
                            src={`${portfolioUrl}${image.src}`}
                            alt={image.alt}
                            width={960}
                            height={600}
                            loading="lazy"
                            decoding="async"
                          />
                        </picture>
                        <span className="gallery-zoom-badge" aria-hidden="true">
                          <ExpandIcon size={15} />
                        </span>
                      </button>
                      {image.caption && <figcaption>{image.caption}</figcaption>}
                    </figure>
                  ))}
                </div>
              ) : (
                <div className="project-gallery-empty">
                  <ImageIcon size={24} />
                  <p>Foto untuk proyek ini belum ditambahkan.</p>
                </div>
              )}
            </section>

            <section className="project-detail-section">
              <h2>Kontribusi Utama</h2>
              <ul className="project-detail-contributions">
                {project.contribution.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="project-detail-sidebar bento-card">
            <h2>Teknologi</h2>
            <div className="project-tech">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            {project.status && <p className="project-status">{project.status}</p>}

            {project.link && (
              <a
                className="button button-primary project-detail-source"
                href={project.link}
                target="_blank"
                rel="noreferrer"
              >
                <span>{project.linkLabel || "Lihat Source Code"}</span>
                <ArrowUpRightIcon size={16} />
              </a>
            )}
          </aside>
        </div>

        {(prevProject || nextProject) && (
          <nav className="project-pager" aria-label="Navigasi antar proyek">
            {prevProject ? (
              <a
                className="bento-card project-pager-card"
                href={`${portfolioUrl}?project=${prevProject.slug}`}
                onClick={(event) => handleProjectSwitch(event, prevProject.slug)}
              >
                <span className="pager-direction">
                  <ArrowLeftIcon size={14} />
                  <span>Proyek Sebelumnya</span>
                </span>
                <strong>{prevProject.title}</strong>
              </a>
            ) : (
              <span />
            )}

            {nextProject && (
              <a
                className="bento-card project-pager-card is-next"
                href={`${portfolioUrl}?project=${nextProject.slug}`}
                onClick={(event) => handleProjectSwitch(event, nextProject.slug)}
              >
                <span className="pager-direction">
                  <span>Proyek Berikutnya</span>
                  <ArrowUpRightIcon size={14} />
                </span>
                <strong>{nextProject.title}</strong>
              </a>
            )}
          </nav>
        )}
      </main>

      <Footer showTopButton={false} />

      {isLightboxOpen && activeImage && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau gambar ${lightboxIndex + 1} dari ${images.length}`}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setLightboxIndex(null);
            }
          }}
        >
          <div className="lightbox-dialog">
            <div className="lightbox-toolbar">
              <span className="lightbox-counter tabular-nums">
                {lightboxIndex + 1} / {images.length}
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                className="lightbox-icon-btn"
                onClick={() => setLightboxIndex(null)}
                aria-label="Tutup pratinjau gambar"
              >
                <CloseIcon size={20} />
              </button>
            </div>

            <div className="lightbox-stage">
              {images.length > 1 && (
                <button
                  type="button"
                  className="lightbox-nav-btn is-prev"
                  onClick={() =>
                    setLightboxIndex((current) => (current - 1 + images.length) % images.length)
                  }
                  aria-label="Gambar sebelumnya"
                >
                  <ChevronLeftIcon size={22} />
                </button>
              )}

              <picture>
                <source
                  srcSet={`${portfolioUrl}${toOptimizedWebp(activeImage.src)}`}
                  type="image/webp"
                />
                <img
                  src={`${portfolioUrl}${activeImage.src}`}
                  alt={activeImage.alt}
                  decoding="async"
                />
              </picture>

              {images.length > 1 && (
                <button
                  type="button"
                  className="lightbox-nav-btn is-next"
                  onClick={() => setLightboxIndex((current) => (current + 1) % images.length)}
                  aria-label="Gambar berikutnya"
                >
                  <ChevronRightIcon size={22} />
                </button>
              )}
            </div>

            {activeImage.caption && (
              <p className="lightbox-caption">{activeImage.caption}</p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
