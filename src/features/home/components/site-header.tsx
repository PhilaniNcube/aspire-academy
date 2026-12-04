import Image from "next/image";
import Link from "next/link";
import {
  ANNOUNCEMENT_BAR,
  HEADER_NAV,
  SITE_BRAND,
} from "@/features/home/home-data";
import { ArrowUpRightIcon } from "./icons";
import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  return (
    <header className="site-header-wrap">
      <div className="announcement-bar content-grid">
        <div className="announcement-bar__inner">
          <span>{ANNOUNCEMENT_BAR.lead}</span>
          <span className="announcement-bar__highlight">
            {ANNOUNCEMENT_BAR.highlight}
          </span>
          <span>{ANNOUNCEMENT_BAR.location}</span>
        </div>
      </div>

      <div className="site-nav-bar content-grid" style={{ position: "relative" }}>
        <div className="site-nav-bar__inner">
          <Link href="/" className="brand-lockup">
            <Image
              src="/images/atba-logo-mark.png"
              alt={`${SITE_BRAND.fullName} logo`}
              width={695}
              height={450}
              className="brand-lockup__mark"
              priority
            />
            <span className="brand-lockup__text">
              <span className="brand-lockup__title">
                {SITE_BRAND.shortTitleTop}
                <br />
                {SITE_BRAND.shortTitleBottom}
              </span>
              <span className="brand-lockup__subtitle">{SITE_BRAND.motto}</span>
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="desktop-nav">
            <ul className="desktop-nav__links">
              {HEADER_NAV.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="desktop-nav__link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <a href="#contact" className="btn btn--amber btn--compact">
              <span>Get in touch</span>
              <ArrowUpRightIcon />
            </a>
          </nav>

          <MobileNav items={HEADER_NAV} />
        </div>
      </div>
    </header>
  );
}
