import { profile, projects } from "../data/portfolioData";
import { updatePointerGlow } from "../utils/pointerGlow";
import { CountUp } from "./CountUp";
import {
  GraduationCapIcon,
  LayersIcon,
  MapPinIcon,
  SparklesIcon,
} from "./Icons";

/**
 * About section arranged as an asymmetric Bento Grid with interactive spotlight cards.
 */
export function AboutSection() {
  return (
    <section
      className="section about-section"
      id="about"
      data-observe-section="about"
    >
      <div className="section-heading">
        <p className="eyebrow">01 / TENTANG SAYA</p>
        <h2>Mengenal saya lebih dekat.</h2>
      </div>

      <div className="bento-about-grid">
        <article
          className="bento-card bento-bio scroll-reveal"
          onPointerMove={(e) => updatePointerGlow(e)}
        >
          <span className="bento-kicker">PROFIL SINGKAT</span>
          <div className="about-copy">
            <p>
              Saya merupakan lulusan Sistem Informasi Universitas Gunadarma
              dengan IPK {profile.gpa}. Selama perkuliahan, saya mengembangkan
              proyek yang mencakup aplikasi web, perancangan sistem, integrasi
              basis data, serta chatbot berbasis Natural Language Processing.
            </p>
            <p>
              Saya ingin mengembangkan karier sebagai Web Developer, terutama
              pada pengembangan fitur, antarmuka, dan integrasi API. Pengalaman
              analisis data dan pengujian saya gunakan sebagai bekal untuk
              membangun aplikasi yang lebih terstruktur dan andal.
            </p>
          </div>
        </article>

        <article
          className="bento-card bento-gpa scroll-reveal"
          style={{ "--reveal-delay": "70ms" }}
          onPointerMove={(e) => updatePointerGlow(e)}
        >
          <div className="bento-card-header">
            <span className="bento-label">IPK Kumulatif</span>
            <span className="bento-pill">Indeks Prestasi</span>
          </div>
          <div className="gpa-readout tabular-nums">
            <strong>
              <CountUp target={profile.gpaNumeric} decimals={2} duration={1150} />
            </strong>
            <span>/ 4,00</span>
          </div>
          <div className="gpa-meter" aria-hidden="true">
            <div
              className="gpa-meter-fill"
              style={{ "--meter-ratio": (profile.gpaNumeric / 4).toFixed(3) }}
            />
          </div>
          <small>Prestasi akademik selama masa studi S1</small>
        </article>

        <article
          className="bento-card bento-stat scroll-reveal"
          style={{ "--reveal-delay": "120ms" }}
          onPointerMove={(e) => updatePointerGlow(e)}
        >
          <span className="bento-icon-badge" aria-hidden="true">
            <GraduationCapIcon size={18} />
          </span>
          <span className="bento-label">Pendidikan</span>
          <strong>S1 Sistem Informasi</strong>
          <small>{profile.university}</small>
        </article>

        <article
          className="bento-card bento-stat scroll-reveal"
          style={{ "--reveal-delay": "170ms" }}
          onPointerMove={(e) => updatePointerGlow(e)}
        >
          <span className="bento-icon-badge" aria-hidden="true">
            <MapPinIcon size={18} />
          </span>
          <span className="bento-label">Domisili</span>
          <strong>{profile.location}</strong>
          <small className="bento-status-inline">
            <span className="status-dot" aria-hidden="true" />
            Terbuka untuk peluang kerja
          </small>
        </article>

        <article
          className="bento-card bento-stat scroll-reveal"
          style={{ "--reveal-delay": "220ms" }}
          onPointerMove={(e) => updatePointerGlow(e)}
        >
          <span className="bento-icon-badge" aria-hidden="true">
            <SparklesIcon size={18} />
          </span>
          <span className="bento-label">Fokus Karier</span>
          <strong>Web Developer</strong>
          <small>Aplikasi web · API · automasi</small>
        </article>

        <article
          className="bento-card bento-stat scroll-reveal"
          style={{ "--reveal-delay": "270ms" }}
          onPointerMove={(e) => updatePointerGlow(e)}
        >
          <span className="bento-icon-badge" aria-hidden="true">
            <LayersIcon size={18} />
          </span>
          <span className="bento-label">Portofolio Proyek</span>
          <strong className="tabular-nums">
            <CountUp target={projects.length} duration={950} /> Proyek Pilihan
          </strong>
          <small>Full-Stack · AI/NLP · Data · UML</small>
        </article>
      </div>
    </section>
  );
}
