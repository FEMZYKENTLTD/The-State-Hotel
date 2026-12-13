import { amenities, hotel } from "@/data/hotel";
import { AmenityGroupBlock, GROUP_ORDER } from "@/components/amenities/AmenityGrid";
import { CtaLink } from "@/components/ui/CtaLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

const FAQS = [
  {
    question: "When can I check in, and when is check-out?",
    answer:
      "Check-in is from 4:00 PM and check-out is by 12:00 PM, as published on the property's Google Maps listing.",
  },
  {
    question: "Is the hotel pet-friendly?",
    answer:
      "Yes — pet-friendly is listed among the hotel's amenities on the listing.",
  },
  {
    question: "Is parking available?",
    answer:
      "Paid parking is listed among the hotel's amenities. The listing does not publish parking rates, height restrictions or the number of spaces.",
  },
  {
    question: "Is the property accessible?",
    answer:
      "Accessibility is listed among the hotel's amenities. Specific access arrangements should be confirmed with the hotel directly.",
  },
  {
    question: "Is the hotel smoke-free?",
    answer: "Yes — smoke-free is listed among the hotel's amenities.",
  },
  {
    question: "Is breakfast included?",
    answer:
      "Breakfast is listed among the hotel's amenities. The listing does not specify a format or whether it is a separate charge.",
  },
];

export function StayPage() {
  return (
    <section className="section section--paper" aria-labelledby="stay-title">
      <div className="container">
        <Reveal>
          <SectionLabel number="02" label="The stay" />
          <div className="section-head">
            <h1 id="stay-title" className="display h-section">
              A four-star stay, set out plainly.
            </h1>
            <p className="lede">
              The listing publishes a defined set of amenities and services.
              Here they are in full, grouped by purpose — nothing added and
              nothing implied.
            </p>
          </div>
        </Reveal>

        <div className="stay-layout">
          <aside className="stay-aside">
            <Reveal as="div" className="stay-card">
              <p className="stay-card__label">Arrival & departure</p>
              <dl className="stay-card__times">
                <div>
                  <dt>Check-in</dt>
                  <dd>{hotel.checkIn}</dd>
                </div>
                <div>
                  <dt>Check-out</dt>
                  <dd>{hotel.checkOut}</dd>
                </div>
              </dl>
              <p className="stay-card__note">
                Times as published on the property&apos;s Google Maps listing.
              </p>
            </Reveal>

            <Reveal as="div" className="stay-card stay-card--quiet" delay={80}>
              <p className="stay-card__label">House notes</p>
              <ul className="stay-card__list">
                <li>Smoke-free property</li>
                <li>Pet-friendly</li>
                <li>Kid-friendly</li>
                <li>Accessible facilities</li>
                <li>Paid parking on site</li>
              </ul>
            </Reveal>

            <Reveal as="div" delay={160}>
              <CtaLink href={hotel.officialSite} target="_blank" className="stay-aside__cta">
                Reserve a stay
              </CtaLink>
              <p className="stay-aside__fine">
                Room categories and rates are confirmed at booking and are not
                reproduced on this page.
              </p>
            </Reveal>
          </aside>

          <div className="stay-groups">
            {GROUP_ORDER.map((group, index) => (
              <Reveal
                as="section"
                key={group}
                delay={index * 70}
                aria-labelledby={`group-${group.toLowerCase()}`}
              >
                <AmenityGroupBlock
                  group={group}
                  items={amenities.filter((amenity) => amenity.group === group)}
                />
              </Reveal>
            ))}
          </div>
        </div>

        <div className="stay-faq">
          <Reveal>
            <SectionLabel number="03" label="Good to know" />
            <h2 className="display h-md" id="stay-faq-title">
              Good to know.
            </h2>
            <p className="lede">
              The questions a prospective guest is most likely to ask — answered
              only from what the listing states.
            </p>
          </Reveal>

          <div className="faq">
            {FAQS.map((faq, index) => (
              <Reveal as="details" className="faq__item" delay={index * 40} key={faq.question}>
                <summary className="faq__summary">{faq.question}</summary>
                <p className="faq__answer">{faq.answer}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
