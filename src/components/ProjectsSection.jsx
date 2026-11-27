import { useEffect, useState } from "react";
import { projectFilters, projects, toOptimizedWebp } from "../data/portfolioData";
import { resetPointerGlow, updatePointerGlow } from "../utils/pointerGlow";
import { ArrowUpRightIcon, ImageIcon } from "./Icons";

function ProjectVisualPreview({ project }) {
  const baseUrl = import.meta.env.BASE_URL;
  const coverImage = project.images?.[0];
  const imageCount = project.images?.length || 0;

  if (coverImage) {
    return (
      <div className={`project-art project-art-has-media art-${project.number}`}>
        <div className="project-art-badges">
          <span className="project-art-number tabular-nums">{project.number}</span>
          <span className="project-art-media-count tabular-nums">
            <ImageIcon size={13} />
            <span>{imageCount} Foto</span>
          </span>
        </div>

        <div className="project-browser-frame">
          <div className="project-browser-bar" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="project-browser-viewport">
            <div className="project-parallax-inner">
              <picture>
                <source
                  srcSet={`${baseUrl}${toOptimizedWebp(coverImage.src, { thumb: true })}`}
                  type="image/webp"
                />
                <img
                  src={`${baseUrl}${coverImage.src}`}
                  alt={coverImage.alt}
                  width={640}
                  height={380}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`project-art art-${project.number}`}>
      <div className="project-art-badges">
        <span className="project-art-number tabular-nums">{project.number}</span>
        <span className="project-art-label">{project.category}</span>
      </div>

      <div className="uml-preview" aria-hidden="true">
        <div className="uml-nodes">
          <span className="uml-node">User</span>
          <span className="uml-connector" />
          <span className="uml-node uml-node-accent">Booking</span>
          <span className="uml-connector" />
          <span className="uml-node">Lapangan</span>
        </div>
        <div className="project-art-symbol">
          {project.artTag}
          <span> / {project.artSubTag}</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Filterable showcase of portfolio projects with real screenshot previews, 3D tilt, and SPA navigation.
 */
export function ProjectsSection({ onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState("Semua");

  useEffect(() => {
    window.dispatchEvent(new CustomEvent("portfolio:scrub-refresh"));
  }, [activeFilter]);

  const visibleProjects =
    activeFilter === "Semua"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const countByFilter = (filter) =>
    filter === "Semua"
      ? projects.length
      : projects.filter((project) => project.category === filter).length;

  const handleCardClick = (event, slug) => {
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

  return (
    <section
      className="section projects-section"
      id="projects"
      data-observe-section="projects"
    >
      <div className="section-heading">
        <p className="eyebrow">03 / PROYEK PILIHAN</p>
        <h2>Proyek yang pernah saya kerjakan.</h2>
        <p className="section-description">
          Beberapa proyek yang menunjukkan pengalaman saya dalam pengembangan
          web, integrasi API, AI, analisis data, dan perancangan sistem.
        </p>
      </div>

      <div className="project-filters" role="group" aria-label="Filter proyek">
        {projectFilters.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <button
              type="button"
              key={filter}
              aria-pressed={isActive}
              className={isActive ? "filter active" : "filter"}
              onClick={() => setActiveFilter(filter)}
            >
              <span>{filter}</span>
              <span className="filter-count tabular-nums">
                {countByFilter(filter)}
              </span>
            </button>
          );
        })}
      </div>

      {visibleProjects.length > 0 ? (
        <div className="projects-grid" key={activeFilter}>
          {visibleProjects.map((project, index) => (
            <article
              className="bento-card project-card filter-animate-in"
              key={project.number}
              style={{ "--reveal-delay": `${index * 65}ms` }}
              onPointerMove={(e) => updatePointerGlow(e, { tilt: true, maxTilt: 5 })}
              onPointerLeave={resetPointerGlow}
            >
              <a
                className="project-card-trigger"
                href={`${import.meta.env.BASE_URL}?project=${project.slug}`}
                onClick={(event) => handleCardClick(event, project.slug)}
                aria-label={`Lihat detail proyek: ${project.title}`}
              >
                <ProjectVisualPreview project={project} />

                <div className="project-body">
                  <p className="project-category">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>

                  <div className="project-tech">
                    {project.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  <span className="project-open-hint">
                    <span>Lihat detail &amp; galeri</span>
                    <ArrowUpRightIcon size={15} />
                  </span>
                </div>
              </a>

              {project.link && (
                <div className="project-card-footer">
                  <a
                    className="project-link"
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>{project.linkLabel}</span>
                    <ArrowUpRightIcon size={15} />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      ) : (
        <div className="projects-empty">
          <p>Belum ada proyek pada kategori ini.</p>
          <button
            type="button"
            className="button button-secondary"
            onClick={() => setActiveFilter("Semua")}
          >
            Tampilkan Semua Proyek
          </button>
        </div>
      )}
    </section>
  );
}
