import { FINAL_CTA_CONTENT } from "@/features/home/home-data";
import { ArrowRightIcon } from "./icons";

export function FinalCtaSection() {
  return (
    <section
      className="final-cta-section content-grid"
      aria-labelledby="final-cta-heading"
    >
      <div className="final-cta-grid">
        <div className="final-cta__copy">
          <p className="eyebrow">{FINAL_CTA_CONTENT.eyebrow}</p>
          <h2 id="final-cta-heading" className="final-cta__title">
            {FINAL_CTA_CONTENT.titleStart}
            <em>{FINAL_CTA_CONTENT.titleEmphasis}</em>
          </h2>
        </div>

        <a href={FINAL_CTA_CONTENT.cta.href} className="btn btn--blue">
          <span>{FINAL_CTA_CONTENT.cta.label}</span>
          <ArrowRightIcon />
        </a>
      </div>
    </section>
  );
}
