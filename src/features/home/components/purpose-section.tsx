import { PURPOSE_CONTENT } from "@/features/home/home-data";
import { CheckIcon } from "./icons";

export function PurposeSection() {
  return (
    <section
      id="purpose"
      className="purpose-section content-grid"
      aria-labelledby="purpose-heading"
    >
      <div className="purpose-grid">
        <div className="purpose-heading-col">
          <p className="eyebrow">{PURPOSE_CONTENT.eyebrow}</p>
          <h2 id="purpose-heading" className="purpose-title">
            {PURPOSE_CONTENT.titleStart} <em>{PURPOSE_CONTENT.titleEmphasis}</em>
          </h2>
        </div>

        <div className="purpose-body-col">
          {PURPOSE_CONTENT.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          <ul className="purpose-pillars">
            {PURPOSE_CONTENT.pillars.map((pillar) => (
              <li key={pillar} className="purpose-pillar">
                <CheckIcon />
                <span>{pillar}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
