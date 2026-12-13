import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { facts, hotel } from "@/data/hotel";

export function BuildingSection() {
  return (
    <section className="section" aria-labelledby="building-title">
      <div className="container">
        <Reveal>
          <SectionLabel number="01" label="The building" />
          <div className="section-head">
            <h2 id="building-title" className="display h-section">
              The building, the street, the view.
            </h2>
            <p className="lede">
              {hotel.description} — and, as the listing puts it, a stay
              that sits squarely in the middle of downtown.
            </p>
          </div>
        </Reveal>

        <div className="facts-grid">
          {facts.slice(0, 3).map((fact, index) => (
            <Reveal as="article" className="fact" delay={index * 90} key={fact.label}>
              <p className="fact__value">{fact.value}</p>
              <p className="fact__label">{fact.label}</p>
              <p className="fact__body">{fact.body}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="gallery__note" style={{ marginTop: "clamp(40px, 5vw, 64px)" }}>
            Business details on this page are taken from the property&apos;s
            public Google Maps listing, retrieved on 13 December 2026.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
