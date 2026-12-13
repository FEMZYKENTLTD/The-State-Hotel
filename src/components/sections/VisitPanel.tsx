import { CtaLink } from "@/components/ui/CtaLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { hotel } from "@/data/hotel";

export function VisitPanel() {
  return (
    <section className="visit-panel" aria-labelledby="visit-panel-title">
      <div className="container visit-panel__grid">
        <div>
          <SectionLabel number="05" label="Visit" />
          <h2 id="visit-panel-title" className="display h-section visit-panel__title">
            Plan your visit.
          </h2>
          <p className="lede">
            Downtown Seattle, on Second Avenue — a four-star address with a
            bustling commercial street outside and Elliott Bay in view.
          </p>

          <dl className="visit-panel__list">
            <div className="visit-panel__item">
              <dt>Address</dt>
              <dd>{hotel.address.formatted}</dd>
            </div>
            <div className="visit-panel__item">
              <dt>Telephone</dt>
              <dd>
                <a href={`tel:${hotel.phone.tel}`}>{hotel.phone.display}</a>
              </dd>
            </div>
            <div className="visit-panel__item">
              <dt>Check-in / check-out</dt>
              <dd>
                {hotel.checkIn} / {hotel.checkOut}
              </dd>
            </div>
          </dl>

          <div className="visit-panel__actions">
            <CtaLink
              href={hotel.googleMapsDirectionsUrl}
              target="_blank"
              variant="light"
            >
              Get directions
            </CtaLink>
            <CtaLink
              href={hotel.officialSite}
              target="_blank"
              variant="on-dark"
              showArrow={false}
            >
              Official site
            </CtaLink>
          </div>
        </div>

        <div className="visit-panel__aside">
          <div className="visit-card">
            <p className="visit-card__label">Coordinates</p>
            <p className="visit-card__coords">
              {hotel.coordinates.latitude.toFixed(5)}° N
              <br />
              {Math.abs(hotel.coordinates.longitude).toFixed(5)}° W
            </p>
            <div className="visit-card__actions">
              <CtaLink
                href={hotel.googleMapsPlaceUrl}
                target="_blank"
                variant="light"
                size="sm"
              >
                View on Google Maps
              </CtaLink>
              <CtaLink
                href={`tel:${hotel.phone.tel}`}
                variant="on-dark"
                size="sm"
                showArrow={false}
              >
                Call the hotel
              </CtaLink>
            </div>
            <p className="visit-card__note">
              The listing publishes check-in and check-out times; it does not
              publish front-desk opening hours.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
