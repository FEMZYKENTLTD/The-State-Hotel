import { amenities } from "@/data/hotel";
import { AmenityGrid } from "@/components/amenities/AmenityGrid";
import { CtaLink } from "@/components/ui/CtaLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

const HIGHLIGHTS = ["free-wifi", "breakfast", "pool", "fitness-center", "parking", "pet-friendly"];

export function StayPreview() {
  const items = amenities.filter((amenity) => HIGHLIGHTS.includes(amenity.id));

  return (
    <section className="section section--sand" aria-labelledby="stay-preview-title">
      <div className="container">
        <Reveal>
          <SectionLabel number="02" label="The stay" />
          <div className="section-head">
            <h2 id="stay-preview-title" className="display h-section">
              The essentials, at a glance.
            </h2>
            <p className="lede">
              A four-star stay with the practicalities sorted — connectivity,
              recreation, breakfast and a little flexibility for guests
              travelling with pets.
            </p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <AmenityGrid items={items} columns={3} surface="sand" />
        </Reveal>

        <Reveal delay={180}>
          <div style={{ marginTop: "clamp(36px, 4vw, 48px)" }}>
            <CtaLink href="/stay" variant="ghost" showArrow={false}>
              See the full amenity list
            </CtaLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
