import { skillGroups } from "../data/portfolioData";
import { updatePointerGlow } from "../utils/pointerGlow";
import {
  BarChartIcon,
  CodeIcon,
  CpuIcon,
  LayersIcon,
  ShieldCheckIcon,
} from "./Icons";

const skillIconMap = {
  web: CodeIcon,
  ai: CpuIcon,
  qa: ShieldCheckIcon,
  system: LayersIcon,
  data: BarChartIcon,
};

/**
 * Skills section organized in a responsive Bento Grid with cursor spotlight and category icons.
 */
export function SkillsSection() {
  return (
    <section
      className="section skills-section"
      id="skills"
      data-observe-section="skills"
    >
      <div className="section-heading">
        <p className="eyebrow">02 / KETERAMPILAN</p>
        <h2>Tools yang saya gunakan.</h2>
        <p className="section-description">
          Keterampilan yang saya gunakan untuk membangun, menghubungkan, dan
          menjaga kualitas aplikasi web.
        </p>
      </div>

      <div className="skills-bento-grid">
        {skillGroups.map((group, index) => {
          const IconComponent = skillIconMap[group.id] || CodeIcon;
          return (
            <article
              className={`bento-card skill-card skill-card-${group.id} scroll-reveal`}
              key={group.title}
              style={{ "--reveal-delay": `${index * 60}ms` }}
              onPointerMove={(e) => updatePointerGlow(e)}
            >
              <div className="skill-card-top">
                <span className="skill-icon-wrap" aria-hidden="true">
                  <IconComponent size={19} />
                </span>
                <span className="skill-number tabular-nums">0{index + 1}</span>
              </div>

              <h3>{group.title}</h3>
              <p className="skill-subtitle">{group.subtitle}</p>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
