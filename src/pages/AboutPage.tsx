import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { facts, hotel } from "@/data/hotel";
import { CtaLink } from "@/components/ui/CtaLink";

const PARAGRAPHS = [
  "The State Hotel occupies a 1904 building at 1501 2nd Avenue in downtown Seattle. The property's listing describes it as stylish and set along a bustling commercial street — an address in the middle of the city's commercial core.",
  "The listing also notes a colorful mural on the building. It is a small, specific detail, the kind that shapes how a place looks before you walk in.",
  "Views of Elliott Bay are the other feature the listing highlights. Water and light are part of the address, not an add-on to it.",
  "The property is categorised on the listing as a four-star hotel. Its published amenities range across comfort, wellness, dining and services — set out plainly on the Stay page.",
];

export function AboutPage() {
  return (
    <section className="section" aria-labelledby="about-title">
      <div className="container">
        <Reveal>
          <SectionLabel number="01" label="About" />
          <div className="section-head">
            <h1 id="about-title" className="display h-section">
              A 1904 building on Second Avenue.
            </h1>
            <p className="lede">
              A short, factual introduction to the property — what it occupies,
              what the street is like, and what the listing actually says.
            </p>
          </div>
        </Reveal>

        <div className="split" style={{ marginTop: "clamp(40px, 5vw, 64px)" }}>
          <Reveal as="figure" className="about-figure">
            <div className="about-figure__frame">
              <img
                src="/images/about-mural.jpg"
                alt="A colourful geometric mural on a brick wall beside a classic urban building"
                width={1200}
                height={900}
              />
            </div>
            <figcaption>
              <span>Surface and colour</span>
              <span>Illustrative imagery</span>
            </figcaption>
          </Reveal>

          <div className="about-copy">
            {PARAGRAPHS.map((paragraph, index) => (
              <Reveal as="p" key={paragraph.slice(0, 24)} delay={index * 90}>
                {paragraph}
              </Reveal>
            ))}
          </div>
        </div>

        <div className="facts-grid facts-grid--four" style={{ marginTop: "clamp(56px, 7vw, 96px)" }}>
          {facts.map((fact, index) => (
            <Reveal as="article" className="fact" delay={index * 90} key={fact.label}>
              <p className="fact__value">{fact.value}</p>
              <p className="fact__label">{fact.label}</p>
              <p className="fact__body">{fact.body}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={140}>
          <div className="note-card">
            <p className="note-card__label">About this content</p>
            <p>
              Every statement on this site is drawn from the property&apos;s
              public Google Maps listing, retrieved on 13 December 2026. Where
              the listing is silent — founding history, staff, awards, room
              configurations or pricing — this site is deliberately silent too.
            </p>
          </div>
        </Reveal>

        <Reveal delay={180}>
          <div style={{ marginTop: "clamp(36px, 4vw, 48px)" }}>
            <CtaLink href={hotel.officialSite} target="_blank">
              Reserve a stay
            </CtaLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
