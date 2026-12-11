"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import { GALLERY_CONTENT, GALLERY_IMAGES } from "@/features/home/home-data";
import { ArrowRightIcon, CloseIcon, ExpandIcon } from "./icons";

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const activePosition = activeIndex ?? 0;
  const activeImage =
    activeIndex === null ? null : GALLERY_IMAGES[activeIndex];

  const step = useCallback((direction: 1 | -1) => {
    setActiveIndex((current) => {
      if (current === null) return current;
      return (
        (current + direction + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
      );
    });
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null && !dialog.open) {
      dialog.showModal();
      closeButtonRef.current?.focus();
    } else if (activeIndex === null && dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  function handleDialogClose() {
    setActiveIndex(null);
    triggerRef.current?.focus();
  }

  function handleDialogKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    }
  }

  function handleDialogClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) {
      setActiveIndex(null);
    }
  }

  return (
    <section
      id="gallery"
      className="gallery-section content-grid"
      aria-labelledby="gallery-heading"
    >
      <div>
        <div className="gallery-header">
          <div className="gallery-header__left">
            <p className="eyebrow">{GALLERY_CONTENT.eyebrow}</p>
            <h2 id="gallery-heading" className="gallery-title">
              {GALLERY_CONTENT.titleStart}{" "}
              <em>{GALLERY_CONTENT.titleEmphasis}</em>
            </h2>
          </div>

          <p className="gallery-header__note">{GALLERY_CONTENT.note}</p>
        </div>

        <ul className="gallery-grid">
          {GALLERY_IMAGES.map((image, index) => (
            <li
              key={image.src}
              className={
                image.feature
                  ? "gallery-tile gallery-tile--feature"
                  : "gallery-tile"
              }
            >
              <button
                type="button"
                className="gallery-tile__button"
                onClick={(event) => {
                  triggerRef.current = event.currentTarget;
                  setActiveIndex(index);
                }}
                aria-label={`View larger: ${image.caption}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={
                    image.feature
                      ? "(max-width: 52rem) 100vw, 50vw"
                      : "(max-width: 52rem) 50vw, 25vw"
                  }
                  className="gallery-tile__img"
                />
                <span className="gallery-tile__overlay" aria-hidden="true">
                  <span className="gallery-tile__meta">
                    <span className="gallery-tile__category">
                      {image.category}
                    </span>
                    <span className="gallery-tile__caption">
                      {image.caption}
                    </span>
                  </span>
                  <span className="gallery-tile__zoom">
                    <ExpandIcon />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-labelledby="lightbox-caption"
        onClose={handleDialogClose}
        onClick={handleDialogClick}
        onKeyDown={handleDialogKeyDown}
      >
        {activeImage ? (
          <div className="lightbox__inner">
            <figure className="lightbox__figure">
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                sizes="94vw"
                className="lightbox__img"
              />

              <button
                ref={closeButtonRef}
                type="button"
                className="lightbox__close"
                onClick={() => setActiveIndex(null)}
                aria-label="Close gallery"
              >
                <CloseIcon />
              </button>

              <button
                type="button"
                className="lightbox__nav lightbox__nav--prev"
                onClick={() => step(-1)}
                aria-label="Previous photograph"
              >
                <ArrowRightIcon />
              </button>

              <button
                type="button"
                className="lightbox__nav lightbox__nav--next"
                onClick={() => step(1)}
                aria-label="Next photograph"
              >
                <ArrowRightIcon />
              </button>
            </figure>

            <div className="lightbox__bar">
              <div>
                <p className="lightbox__category">{activeImage.category}</p>
                <p id="lightbox-caption" className="lightbox__caption">
                  {activeImage.caption}
                </p>
              </div>
              <p className="lightbox__counter" aria-live="polite">
                {String(activePosition + 1).padStart(2, "0")} /{" "}
                {String(GALLERY_IMAGES.length).padStart(2, "0")}
              </p>
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
