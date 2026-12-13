import type { Amenity, AmenityGroup } from "@/data/hotel";
import { amenities } from "@/data/hotel";

export const GROUP_ORDER: AmenityGroup[] = [
  "Comfort",
  "Wellness",
  "Dining",
  "Services",
  "Access",
  "Policy",
];

const GROUP_NOTES: Record<AmenityGroup, string> = {
  Comfort: "Connectivity and climate",
  Wellness: "Recreation",
  Dining: "Food and drink",
  Services: "Arrival and assistance",
  Access: "Accessibility and welcome",
  Policy: "House policy",
};

type AmenityGridProps = {
  items?: Amenity[];
  columns?: 2 | 3;
  surface?: "paper" | "sand";
  className?: string;
};

export function AmenityGrid({
  items = amenities,
  columns = 3,
  surface = "paper",
  className = "",
}: AmenityGridProps) {
  return (
    <div
      className={`amenity-grid ${
        columns === 2 ? "amenity-grid--2" : ""
      } ${surface === "sand" ? "amenity-grid--onSand" : ""} ${className}`.trim()}
    >
      {items.map((amenity) => {
        const Icon = amenity.icon;
        return (
          <div className="amenity" key={amenity.id}>
            <span className="amenity__icon" aria-hidden="true">
              <Icon />
            </span>
            <span className="amenity__label">{amenity.label}</span>
            <span className="amenity__note">{amenity.note}</span>
          </div>
        );
      })}
    </div>
  );
}

export function AmenityGroupBlock({
  group,
  items,
}: {
  group: AmenityGroup;
  items: Amenity[];
}) {
  if (items.length === 0) return null;
  return (
    <div>
      <div className="group-head">
        <h2>{group}</h2>
        <span>{GROUP_NOTES[group]}</span>
      </div>
      <AmenityGrid items={items} columns={3} />
    </div>
  );
}
