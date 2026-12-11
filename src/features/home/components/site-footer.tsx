import Image from "next/image";
import {
  CONTACT_DETAILS,
  REGISTRATION_FORM,
  SITE_BRAND,
} from "@/features/home/home-data";
import { DownloadIcon } from "./icons";

export function SiteFooter() {
  return (
    <footer id="contact" className="site-footer content-grid">
      <div>
        <div className="footer-grid">
          <div className="footer-col">
            <div className="brand-lockup">
              <Image
                src="/images/atba-logo-mark.png"
                alt={`${SITE_BRAND.fullName} logo`}
                width={695}
                height={450}
                className="brand-lockup__mark"
              />
              <div className="brand-lockup__text">
                <p className="brand-lockup__title">
                  {SITE_BRAND.shortTitleTop}
                  <br />
                  {SITE_BRAND.shortTitleBottom}
                </p>
                <p className="brand-lockup__subtitle">{SITE_BRAND.motto}</p>
              </div>
            </div>

            <p className="footer-detail">
              Registered Non-Profit and Public Benefit Organisation supporting
              academic development, Second Chance Matric learners, and
              community skills pathways.
            </p>

            <div className="footer-reg-badges">
              <span>NPO Reg. No. {SITE_BRAND.npoNumber}</span>
              <span>PBO No. {SITE_BRAND.pboNumber}</span>
            </div>
          </div>

          <div className="footer-col">
            <h2 className="footer-col__heading">Visit &amp; Contact</h2>
            <address
              className="footer-detail"
              style={{ fontStyle: "normal" }}
            >
              {CONTACT_DETAILS.addressLine1}
              <br />
              {CONTACT_DETAILS.addressLine2}
            </address>
            <p className="footer-detail">
              Phone:{" "}
              <a href={CONTACT_DETAILS.phoneHref} className="footer-link">
                {CONTACT_DETAILS.phoneDisplay}
              </a>
            </p>
            <p className="footer-detail">
              Email:{" "}
              <a href={CONTACT_DETAILS.emailHref} className="footer-link">
                {CONTACT_DETAILS.email}
              </a>
            </p>

            <a
              href={REGISTRATION_FORM.href}
              download={REGISTRATION_FORM.downloadName}
              className="footer-form-link"
            >
              <DownloadIcon />
              <span>{REGISTRATION_FORM.label} (PDF)</span>
            </a>
          </div>

          <div className="footer-col">
            <h2 className="footer-col__heading">Donations &amp; Banking</h2>
            <p className="footer-detail">
              Contributions support academic resources, learning materials, and
              opportunities for learners from disadvantaged communities.
            </p>
            <dl className="footer-bank-card">
              <div className="footer-bank-card__row">
                <dt className="footer-bank-card__label">Bank</dt>
                <dd className="footer-bank-card__value">
                  {CONTACT_DETAILS.bankName}
                </dd>
              </div>
              <div className="footer-bank-card__row">
                <dt className="footer-bank-card__label">Account Holder</dt>
                <dd className="footer-bank-card__value">
                  {CONTACT_DETAILS.accountHolder}
                </dd>
              </div>
              <div className="footer-bank-card__row">
                <dt className="footer-bank-card__label">Account Number</dt>
                <dd className="footer-bank-card__value">
                  {CONTACT_DETAILS.accountNumber}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {SITE_BRAND.fullName} (
            {SITE_BRAND.acronym}). All rights reserved.
          </p>
          <p>
            NPO {SITE_BRAND.npoNumber} · PBO {SITE_BRAND.pboNumber}
          </p>
        </div>
      </div>
    </footer>
  );
}
