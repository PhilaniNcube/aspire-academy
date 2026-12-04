import { PROGRAMMES, PROGRAMMES_HEADER } from "@/features/home/home-data";
import { ProgrammeIcon } from "./icons";

export function ProgrammesSection() {
  return (
    <section
      id="programmes"
      className="programmes-section content-grid"
      aria-labelledby="programmes-heading"
    >
      <div>
        <div className="programmes-header">
          <div className="programmes-header__left">
            <p className="eyebrow">{PROGRAMMES_HEADER.eyebrow}</p>
            <h2 id="programmes-heading" className="programmes-title">
              {PROGRAMMES_HEADER.title}
            </h2>
          </div>

          <p className="programmes-header__note">{PROGRAMMES_HEADER.note}</p>
        </div>

        <div className="programmes-cards">
          {PROGRAMMES.map((item) => (
            <article
              key={item.number}
              className={`programme-card programme-card--${item.accent}`}
            >
              <div className="programme-card__top">
                <div className="programme-card__meta">
                  <span className="programme-card__number">{item.number}</span>
                  <span className="programme-card__category">
                    {item.category}
                  </span>
                </div>
                <ProgrammeIcon
                  accent={item.accent}
                  className="programme-card__icon"
                />
              </div>

              <h3 className="programme-card__title">{item.title}</h3>

              <p className="programme-card__description">{item.description}</p>

              <p className="programme-card__tag">{item.tag}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
