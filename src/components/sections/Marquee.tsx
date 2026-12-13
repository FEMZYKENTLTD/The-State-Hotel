import { amenities } from "@/data/hotel";

const ITEMS = amenities.map((amenity) => amenity.label);

export function Marquee() {
  return (
    <div className="marquee" aria-label="Hotel amenities">
      <div className="marquee__track">
        {[0, 1].map((pass) => (
          <div className="marquee__group" aria-hidden={pass === 1} key={pass}>
            {ITEMS.map((label) => (
              <span className="marquee__item" key={`${pass}-${label}`}>
                <span className="marquee__dot" aria-hidden="true" />
                {label}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
