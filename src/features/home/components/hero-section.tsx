import Image from "next/image";
import { HERO_CONTENT } from "@/features/home/home-data";
import { ArrowDownIcon, ArrowRightIcon, ArrowUpRightIcon } from "./icons";

export function HeroSection() {
  return (
    <section className="hero-section content-grid" aria-labelledby="hero-heading">
      <div>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">{HERO_CONTENT.eyebrow}</p>

            <h1 id="hero-heading" className="hero-title">
              {HERO_CONTENT.titleStart} <em>{HERO_CONTENT.titleEmphasis}</em>
            </h1>

            <p className="hero-lead">{HERO_CONTENT.lead}</p>

            <div className="hero-actions">
              <a href={HERO_CONTENT.primaryCta.href} className="btn btn--blue">
                <span>{HERO_CONTENT.primaryCta.label}</span>
                <ArrowRightIcon />
              </a>

              <a href={HERO_CONTENT.secondaryCta.href} className="text-link">
                <span>{HERO_CONTENT.secondaryCta.label}</span>
                <ArrowUpRightIcon />
              </a>
            </div>
          </div>

          <div className="hero-stage">
            <div className="hero-frame-wrap">
              <div className="hero-arch-backdrop" aria-hidden="true" />

              <div className="hero-floating-badge" aria-hidden="true">
                <span>
                  {HERO_CONTENT.badgeLine1}
                  <br />
                  {HERO_CONTENT.badgeLine2}
                </span>
              </div>

              <div className="hero-photo-frame">
                <Image
                  src="/images/hero-classroom.jpg"
                  alt="Learners seated in a classroom with hands raised during a lesson"
                  width={1600}
                  height={795}
                  priority
                  sizes="(max-width: 56rem) 100vw, 48vw"
                  className="hero-photo-img"
                />
                <div className="hero-photo-tint" aria-hidden="true" />
                <div className="hero-photo-scrim" aria-hidden="true" />
                <div className="hero-photo-caption">
                  <p className="hero-photo-quote">
                    {HERO_CONTENT.photoQuoteLine1}
                    <br />
                    {HERO_CONTENT.photoQuoteLine2}
                  </p>
                  <p className="hero-photo-location">
                    {HERO_CONTENT.photoLocation}
                  </p>
                </div>
              </div>

              <ArrowUpRightIcon className="hero-corner-arrow" />
            </div>

            <p className="hero-vertical-note" aria-hidden="true">
              {HERO_CONTENT.verticalCaption}
            </p>
          </div>
        </div>

        <a href="#impact" className="hero-scroll-cue">
          <ArrowDownIcon />
          <span>{HERO_CONTENT.scrollCue}</span>
        </a>
      </div>
    </section>
  );
}
