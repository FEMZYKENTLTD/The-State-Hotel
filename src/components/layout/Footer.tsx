import { Link } from "react-router-dom";
import { Mark } from "@/components/ui/Mark";
import { hotel } from "@/data/hotel";

const NAV = [
  { to: "/about", label: "About" },
  { to: "/stay", label: "Stay" },
  { to: "/dining", label: "Dining" },
  { to: "/visit", label: "Visit" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <span className="brand">
              <Mark className="brand__mark" />
              <span className="brand__text">
                The State <em>Hotel</em>
              </span>
            </span>
            <p>
              A four-star hotel at 1501 2nd Avenue in downtown Seattle — a 1904
              building with a colorful mural, set along a bustling commercial
              street with views of Elliott Bay.
            </p>
          </div>

          <div>
            <h2 className="footer-title">Explore</h2>
            {NAV.map((item) => (
              <Link key={item.to} to={item.to} className="footer-link">
                {item.label}
              </Link>
            ))}
          </div>

          <div>
            <h2 className="footer-title">The property</h2>
            <dl className="footer-meta">
              <div>
                <dt>Address</dt>
                <dd>{hotel.address.formatted}</dd>
              </div>
              <div>
                <dt>Telephone</dt>
                <dd>
                  <a href={`tel:${hotel.phone.tel}`}>{hotel.phone.display}</a>
                </dd>
              </div>
              <div>
                <dt>Official site</dt>
                <dd>
                  <a href={hotel.officialSite} target="_blank" rel="noopener noreferrer">
                    statehotel.com
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div>
            <h2 className="footer-title">Details</h2>
            <dl className="footer-meta">
              <div>
                <dt>Check-in</dt>
                <dd>{hotel.checkIn}</dd>
              </div>
              <div>
                <dt>Check-out</dt>
                <dd>{hotel.checkOut}</dd>
              </div>
              <div>
                <dt>Rating</dt>
                <dd>
                  {hotel.rating.score} / 5 · {hotel.rating.reviewCount} reviews on{" "}
                  {hotel.rating.source}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mural-band mural-band--footer" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>

        <div className="footer-bottom">
          <p>
            Concept website prepared by Kerifem Digital Ventures as a proposal.
            It has not been commissioned by the property, which retains its own
            official site. Business details are drawn from the property&apos;s
            public Google Maps listing; photography is illustrative.
          </p>
          <nav aria-label="Footer">
            <a href={hotel.googleMapsSourceUrl} target="_blank" rel="noopener noreferrer">
              View the Google Maps listing
            </a>
            <a href={hotel.officialSite} target="_blank" rel="noopener noreferrer">
              Official site
            </a>
            <a href={`tel:${hotel.phone.tel}`}>Call {hotel.phone.display}</a>
          </nav>
        </div>
        <p className="footer-legal">© {new Date().getFullYear()} Kerifem Digital Ventures</p>
      </div>
    </footer>
  );
}
