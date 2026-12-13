import { CtaLink } from "@/components/ui/CtaLink";
import { hotel } from "@/data/hotel";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__media-full">
        <img
          src="/images/hero-exterior.jpg"
          alt="A classic early-twentieth-century hotel facade at dusk, tall windows lit along a quiet city street"
          width={1600}
          height={900}
          fetchPriority="high"
        />
        <div className="hero__scrim" aria-hidden="true" />
      </div>

      <div className="container hero__content">
        <div className="hero__inner">
          <p className="hero__kicker">Seattle · Downtown</p>
          <h1 id="hero-title" className="display h-hero hero__title">
            Built in 1904,
            <br />
            with <em>Elliott Bay</em> in view.
          </h1>
          <p className="lede hero__lede">{hotel.summary}</p>
          <div className="hero__actions">
            <CtaLink
              href={hotel.officialSite}
              target="_blank"
            >
              Reserve your stay
            </CtaLink>
            <CtaLink href="/about" variant="on-dark" showArrow={false}>
              Explore the hotel
            </CtaLink>
          </div>
          <dl className="hero__facts">
            <div className="hero__fact">
              <dt>Check-in</dt>
              <dd>{hotel.checkIn}</dd>
            </div>
            <div className="hero__fact">
              <dt>Check-out</dt>
              <dd>{hotel.checkOut}</dd>
            </div>
            <div className="hero__fact">
              <dt>Guest rating</dt>
              <dd>
                {hotel.rating.score} / 5 · {hotel.rating.reviewCount} reviews
              </dd>
            </div>
          </dl>
          <p className="hero__media-note">
            Illustrative imagery <span aria-hidden="true">·</span> 1501 2nd Ave
          </p>
        </div>
      </div>
    </section>
  );
}
