import { useEffect, useState } from "react";
import { profile } from "../data/portfolioData";
import { updatePointerGlow } from "../utils/pointerGlow";
import {
  ArrowUpIcon,
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  MailIcon,
} from "./Icons";

/**
 * Contact CTA section with instant email copy feedback and global footer.
 */
export function ContactSection() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = window.setTimeout(() => setCopied(false), 2400);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section
      className="section contact-section bento-card scroll-reveal"
      id="contact"
      data-observe-section="contact"
      onPointerMove={(e) => updatePointerGlow(e)}
    >
      <p className="eyebrow">04 / KONTAK</p>
      <h2>Mari terhubung.</h2>

      <p className="contact-description">
        Saya terbuka untuk peluang kerja, magang, dan kolaborasi proyek,
        terutama di bidang pengembangan web, integrasi API, dan automasi.
      </p>

      <div className="hero-actions contact-actions">
        <a className="button button-primary" href={`mailto:${profile.email}`}>
          <MailIcon size={16} />
          <span>Hubungi melalui Email</span>
          <ArrowUpRightIcon size={16} />
        </a>

        <button
          type="button"
          className="button button-secondary"
          onClick={handleCopyEmail}
        >
          {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
          <span>{copied ? "Email Disalin!" : "Salin Alamat Email"}</span>
        </button>

        <a
          className="button button-secondary"
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
        >
          <span>LinkedIn</span>
          <ArrowUpRightIcon size={16} />
        </a>

        <a
          className="button button-secondary"
          href={profile.github}
          target="_blank"
          rel="noreferrer"
        >
          <span>GitHub</span>
          <ArrowUpRightIcon size={16} />
        </a>
      </div>

      <p className="contact-note" aria-live="polite">
        {copied
          ? `${profile.email} telah disalin ke clipboard.`
          : "Kunjungi profil LinkedIn dan GitHub saya untuk melihat informasi profesional serta proyek yang pernah dikerjakan."}
      </p>
    </section>
  );
}

/**
 * Site footer with copyright and quick scroll-to-top link.
 */
export function Footer({ showTopButton = true }) {
  return (
    <footer className="footer">
      <p>© 2026 Muhammad Fadhil. All rights reserved.</p>
      {showTopButton && (
        <a className="footer-top-link" href="#home" aria-label="Kembali ke atas halaman">
          <span>Kembali ke atas</span>
          <ArrowUpIcon size={15} />
        </a>
      )}
    </footer>
  );
}
