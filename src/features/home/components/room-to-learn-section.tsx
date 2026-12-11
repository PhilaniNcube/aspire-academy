import Image from "next/image";
import { ROOM_TO_LEARN_CONTENT } from "@/features/home/home-data";
import { CheckIcon } from "./icons";

export function RoomToLearnSection() {
  return (
    <section
      id="room-to-learn"
      className="room-section content-grid"
      aria-labelledby="room-heading"
    >
      <div className="room-grid">
        <div className="room-visual">
          <div className="room-orange-card">
            <Image
              src="/images/academy-4.jpeg"
              alt="A speaker addressing a hall of seated learners with a presentation on screen"
              width={1287}
              height={1236}
              sizes="(max-width: 54rem) 100vw, 46vw"
              className="room-photo-img"
            />
          </div>

          <div className="room-crimson-card">
            <p className="room-crimson-card__title">
              {ROOM_TO_LEARN_CONTENT.cardTitleLine1}
              <br />
              {ROOM_TO_LEARN_CONTENT.cardTitleLine2}
            </p>
            <p className="room-crimson-card__caption">
              {ROOM_TO_LEARN_CONTENT.cardCaption}
            </p>
          </div>
        </div>

        <div className="room-content">
          <p className="eyebrow">{ROOM_TO_LEARN_CONTENT.eyebrow}</p>

          <h2 id="room-heading" className="room-title">
            {ROOM_TO_LEARN_CONTENT.titleStart}{" "}
            <em>{ROOM_TO_LEARN_CONTENT.titleEmphasis}</em>
          </h2>

          <p className="room-lead">{ROOM_TO_LEARN_CONTENT.lead}</p>

          <ul className="room-checklist">
            {ROOM_TO_LEARN_CONTENT.checklist.map((item) => (
              <li key={item} className="room-checklist__item">
                <span className="room-checklist__badge" aria-hidden="true">
                  <CheckIcon />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
