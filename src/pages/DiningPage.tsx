import { diningVenues, hotel } from "@/data/hotel";
import { CtaLink } from "@/components/ui/CtaLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function DiningPage() {
  return (
    <section className="section section--ink" aria-labelledby="dining-page-title">
      <div className="container">
        <Reveal>
          <SectionLabel number="03" label="Dining" />
          <div className="section-head">
            <h1 id="dining-page-title" className="display h-section">
              Two venues, listed at the property.
            </h1>
            <p className="lede">
              The property&apos;s listing identifies two dining destinations
              within the building. Both are named here; neither is described
              beyond what the listing states.
            </p>
          </div>
        </Reveal>

        <div className="dining-grid">
          {diningVenues.map((venue, index) => (
            <Reveal as="article" className="dining-card" delay={index * 120} key={venue.id}>
              <div className="dining-card__body">
                <p className="dining-card__index">{String(index + 1).padStart(2, "0")}</p>
                <h2 className="dining-card__name">{venue.name}</h2>
                <p className="dining-card__kind">{venue.kind}</p>
                <p className="dining-card__detail">
                  {index === 0
                    ? "Listed at the property on Floor 1."
                    : "Listed among the venues at the property."}
                </p>
              </div>
              <div className="dining-card__media">
                <img
                  src={venue.image}
                  alt={`Atmospheric view of ${venue.name}`}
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
            <strong>A note on scope:</strong> menus, opening times and booking
            channels are set by the venues and are not published here. The
            listing identifies the venues and their position within the
            property; this concept site adds nothing further.
          </p>
        </Reveal>

        <Reveal delay={200}>
          <div style={{ marginTop: "clamp(36px, 4vw, 48px)" }}>
            <CtaLink href={hotel.officialSite} target="_blank">
              Plan your stay
            </CtaLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
