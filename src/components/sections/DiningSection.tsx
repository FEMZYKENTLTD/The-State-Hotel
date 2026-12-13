import { diningVenues } from "@/data/hotel";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function DiningSection() {
  return (
    <section className="section section--ink" aria-labelledby="dining-title">
      <div className="container">
        <Reveal>
          <SectionLabel number="03" label="Dining" />
          <div className="section-head">
            <h2 id="dining-title" className="display h-section">
              Two venues, listed at the property.
            </h2>
            <p className="lede">
              The property&apos;s listing names two dining destinations within
              the building — a restaurant on Floor 1 and a rooftop bar.
            </p>
          </div>
        </Reveal>

        <div className="dining-grid">
          {diningVenues.map((venue, index) => (
            <Reveal as="article" className="dining-card" delay={index * 110} key={venue.id}>
              <div className="dining-card__body">
                <p className="dining-card__index">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="dining-card__name">{venue.name}</h3>
                <p className="dining-card__kind">{venue.kind}</p>
                <p className="dining-card__detail">{venue.detail}</p>
              </div>
              <div className="dining-card__media">
                <img
                  src={venue.image}
                  alt={`Atmospheric interior view of ${venue.name}`}
                  width={900}
                  height={1125}
                  loading="lazy"
                />
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={160}>
          <p className="dining-note">
            <strong>Note:</strong> menus, opening times and reservations are set
            by the venues themselves. This concept site does not publish or
            imply them; the listing identifies the venues and their location
            within the property.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
