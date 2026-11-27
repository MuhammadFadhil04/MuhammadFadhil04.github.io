import { profile, toOptimizedWebp } from "../data/portfolioData";
import { resetPointerGlow, updatePointerGlow } from "../utils/pointerGlow";
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  BarChartIcon,
  CodeIcon,
  MailIcon,
} from "./Icons";

/**
 * Hero section featuring staggered intro choreography, gradient typography, and interactive profile card.
 */
export function HeroSection() {
  return (
    <section className="hero section" id="home" data-observe-section="home">
      <div className="hero-content">
        <div className="availability hero-stagger" style={{ "--stagger": "0ms" }}>
          <span className="status-dot" aria-hidden="true" />
          <span>FRESH GRADUATE · OPEN TO OPPORTUNITIES</span>
        </div>

        <p className="eyebrow hero-stagger" style={{ "--stagger": "70ms" }}>
          HALO, SAYA
        </p>

        <h1 className="hero-stagger" style={{ "--stagger": "130ms" }}>
          Muhammad
          <br />
          <span className="gradient-text">Fadhil</span>
        </h1>

        <h2 className="hero-stagger" style={{ "--stagger": "190ms" }}>
          Information Systems Graduate
          <br />
          <span>Web Developer · API · Automasi</span>
        </h2>

        <p className="hero-description hero-stagger" style={{ "--stagger": "250ms" }}>
          Saya membangun aplikasi web yang membantu proses sehari-hari menjadi
          lebih teratur, dari sistem reservasi hingga asisten operasional.
          Fokus saya ada pada pengembangan fitur, integrasi API, dan pengalaman
          pengguna.
        </p>

        <div className="hero-actions hero-stagger" style={{ "--stagger": "310ms" }}>
          <a className="button button-primary" href="#projects">
            <span>Jelajahi Proyek</span>
            <ArrowUpRightIcon size={16} />
          </a>

          <a
            className="button button-secondary"
            href={`${import.meta.env.BASE_URL}cv.pdf`}
            download="CV-Muhammad-Fadhil.pdf"
          >
            <span>Download CV</span>
            <ArrowDownIcon size={16} />
          </a>

          <a className="button button-ghost" href={`mailto:${profile.email}`}>
            <MailIcon size={16} />
            <span>Hubungi Saya</span>
          </a>
        </div>

        <div className="hero-meta hero-stagger" style={{ "--stagger": "370ms" }}>
          <span>{profile.location}</span>
          <span>{profile.university}</span>
          <span className="tabular-nums">IPK {profile.gpa}</span>
        </div>
      </div>

      <div
        className="hero-visual"
        aria-label="Ringkasan profil"
        onPointerMove={(event) => updatePointerGlow(event, { tilt: true, maxTilt: 4 })}
        onPointerLeave={resetPointerGlow}
      >
        <div className="hero-orbit-layer" aria-hidden="true">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
        </div>

        <div className="profile-frame">
          <picture>
            <source
              srcSet={`${import.meta.env.BASE_URL}${toOptimizedWebp("profile.jpg")}`}
              type="image/webp"
            />
            <img
              className="profile-photo"
              src={`${import.meta.env.BASE_URL}profile.jpg`}
              alt="Foto profil Muhammad Fadhil"
              width={256}
              height={298}
              decoding="sync"
              fetchPriority="high"
            />
          </picture>
        </div>

        <div className="floating-card card-top">
          <span className="card-icon" aria-hidden="true">
            <CodeIcon size={18} />
          </span>
          <div>
            <strong>Web Development</strong>
            <small>Building digital solutions</small>
          </div>
        </div>

        <div className="floating-card card-bottom">
          <span className="card-icon" aria-hidden="true">
            <BarChartIcon size={18} />
          </span>
          <div>
            <strong>Data Analyst</strong>
            <small>Analisis dan visualisasi data</small>
          </div>
        </div>

        <span className="visual-label">PORTOFOLIO · 2026</span>
      </div>
    </section>
  );
}
