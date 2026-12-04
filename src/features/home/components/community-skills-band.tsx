import { COMMUNITY_SKILLS_CONTENT } from "@/features/home/home-data";
import { ArrowUpRightIcon } from "./icons";

export function CommunitySkillsBand() {
  return (
    <section
      id="community"
      className="skills-band content-grid"
      aria-labelledby="skills-heading"
    >
      <div className="skills-band__rings" aria-hidden="true" />

      <div className="skills-grid">
        <div className="skills-heading-col">
          <p className="eyebrow eyebrow--on-dark">
            {COMMUNITY_SKILLS_CONTENT.eyebrow}
          </p>
          <h2 id="skills-heading" className="skills-title">
            {COMMUNITY_SKILLS_CONTENT.titleStart}
            <em>{COMMUNITY_SKILLS_CONTENT.titleEmphasis}</em>
          </h2>
        </div>

        <div className="skills-body-col">
          {COMMUNITY_SKILLS_CONTENT.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          <a
            href={COMMUNITY_SKILLS_CONTENT.cta.href}
            className="text-link text-link--on-dark"
          >
            <span>{COMMUNITY_SKILLS_CONTENT.cta.label}</span>
            <ArrowUpRightIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
