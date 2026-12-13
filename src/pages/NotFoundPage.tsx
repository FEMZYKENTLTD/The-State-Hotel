import { Link } from "react-router-dom";
import { CtaLink } from "@/components/ui/CtaLink";

export function NotFoundPage() {
  return (
    <section className="section" aria-labelledby="not-found-title">
      <div className="container" style={{ textAlign: "center", maxWidth: "720px" }}>
        <p className="eyebrow" style={{ justifyContent: "center" }} aria-hidden="true">
          <span className="num">404</span>
          <span>Off the itinerary</span>
        </p>
        <h1 id="not-found-title" className="display h-section" style={{ marginTop: "clamp(24px, 4vw, 40px)" }}>
          This page isn&apos;t part of the stay.
        </h1>
        <p className="lede" style={{ margin: "0 auto", textAlign: "center" }}>
          The address may be out of date, or the room number was mistyped. The
          rest of the property is still where it was.
        </p>
        <div
          className="hero__actions"
          style={{ justifyContent: "center", marginTop: "clamp(28px, 4vw, 40px)" }}
        >
          <Link to="/" className="btn btn--primary">
            Back to the front desk
          </Link>
          <CtaLink href="/visit" variant="ghost" showArrow={false}>
            Find the address
          </CtaLink>
        </div>
      </div>
    </section>
  );
}
