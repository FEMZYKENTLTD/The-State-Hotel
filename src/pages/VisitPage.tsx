import { CtaLink } from "@/components/ui/CtaLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { hotel } from "@/data/hotel";

export function VisitPage() {
  return (
    <section className="section section--sand" aria-labelledby="visit-title">
      <div className="container">
        <Reveal>
          <SectionLabel number="04" label="Visit" />
          <div className="section-head">
            <h1 id="visit-title" className="display h-section">
              Find it on Second Avenue.
            </h1>
            <p className="lede">
              Downtown Seattle, a short walk from the water. Everything below is
              taken from the property&apos;s listing.
            </p>
          </div>
        </Reveal>

        <div className="visit-grid">
          <Reveal as="article" className="visit-card visit-card--light">
            <p className="visit-card__label">Address</p>
            <p className="visit-card__address">
              {hotel.address.street}
              <br />
              {hotel.address.city}, {hotel.address.region} {hotel.address.postalCode}
              <br />
              {hotel.address.country}
            </p>
            <p className="visit-card__note">
              The listing describes the location as a bustling commercial
              street in downtown Seattle.
            </p>
            <div className="visit-card__actions">
              <CtaLink
                href={hotel.googleMapsDirectionsUrl}
                target="_blank"
              >
                Get directions
              </CtaLink>
              <CtaLink
                href={hotel.googleMapsPlaceUrl}
                target="_blank"
                variant="ghost"
                size="sm"
              >
                View the listing
              </CtaLink>
            </div>
          </Reveal>

          <Reveal as="article" className="visit-card visit-card--light" delay={100}>
            <p className="visit-card__label">Contact</p>
            <p className="visit-card__address">
              <a href={`tel:${hotel.phone.tel}`}>{hotel.phone.display}</a>
            </p>
            <p className="visit-card__note">
              The listing publishes a single telephone number for the property.
            </p>
            <div className="visit-card__actions">
              <CtaLink
                href={hotel.officialSite}
                target="_blank"
                variant="ghost"
                size="sm"
              >
                Visit the official site
              </CtaLink>
            </div>
          </Reveal>

          <Reveal as="article" className="visit-card visit-card--light" delay={160}>
            <p className="visit-card__label">Hours of stay</p>
            <dl className="visit-card__times">
              <div>
                <dt>Check-in</dt>
                <dd>{hotel.checkIn}</dd>
              </div>
              <div>
                <dt>Check-out</dt>
                <dd>{hotel.checkOut}</dd>
              </div>
            </dl>
            <p className="visit-card__note">
              The listing publishes check-in and check-out times. It does not
              publish front-desk opening hours, so none are shown here.
            </p>
          </Reveal>

          <Reveal as="article" className="visit-card visit-card--light" delay={220}>
            <p className="visit-card__label">Coordinates</p>
            <p className="visit-card__coords">
              {hotel.coordinates.latitude.toFixed(5)}° N
              <br />
              {Math.abs(hotel.coordinates.longitude).toFixed(5)}° W
            </p>
            <p className="visit-card__note">
              The location opens in Google Maps rather than being re-drawn here,
              so the pin always matches the live listing.
            </p>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <p className="visit-footnote">
            This concept site embeds no third-party map widget. Directions and
            the live listing open in Google Maps from the property&apos;s own
            listing.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
