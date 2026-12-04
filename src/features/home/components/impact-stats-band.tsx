import { IMPACT_INTRO, IMPACT_STATS } from "@/features/home/home-data";

export function ImpactStatsBand() {
  return (
    <section
      id="impact"
      className="impact-band content-grid"
      aria-label="Academy impact and reach"
    >
      <div className="impact-grid">
        <div className="impact-intro">
          <p className="impact-intro__eyebrow">{IMPACT_INTRO.eyebrow}</p>
          <p className="impact-intro__copy">{IMPACT_INTRO.copy}</p>
        </div>

        {IMPACT_STATS.map((stat) => (
          <div key={stat.value} className="impact-stat">
            <p className="impact-stat__value">{stat.value}</p>
            <p className="impact-stat__label">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
