"use client";

import { useEffect, useId, useState } from "react";
import type { NavItem } from "@/features/home/home-data";
import { ArrowUpRightIcon } from "./icons";

export function MobileNav({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <div className="mobile-nav-wrap">
      <button
        type="button"
        className="mobile-nav-toggle"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setOpen((prev) => !prev)}
      >
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
          {open ? (
            <path
              d="M5 5l10 10M15 5 5 15"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          ) : (
            <path
              d="M3.5 5.5h13M3.5 10h13M3.5 14.5h13"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          )}
        </svg>
      </button>

      {open ? (
        <div
          id={panelId}
          className="mobile-nav-panel content-grid full-width"
          style={{
            position: "absolute",
            insetInline: 0,
            insetBlockStart: "100%",
          }}
        >
          <nav aria-label="Mobile navigation" className="mobile-nav-panel__inner">
            {items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="mobile-nav-panel__link"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="btn btn--amber btn--compact mobile-nav-panel__cta"
              onClick={() => setOpen(false)}
            >
              <span>Get in touch</span>
              <ArrowUpRightIcon />
            </a>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
