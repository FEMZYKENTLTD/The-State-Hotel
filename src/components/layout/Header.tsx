import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { X } from "lucide-react";
import { CtaLink } from "@/components/ui/CtaLink";
import { Mark } from "@/components/ui/Mark";
import { hotel } from "@/data/hotel";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { useScrollProgress } from "@/hooks/useScrollProgress";

const NAV_ITEMS = [
  { to: "/about", label: "About" },
  { to: "/stay", label: "Stay" },
  { to: "/dining", label: "Dining" },
  { to: "/visit", label: "Visit" },
];

export function SiteHeader() {
  const { pathname } = useLocation();
  const { progress, scrolled } = useScrollProgress();
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useFocusTrap<HTMLDivElement>(menuOpen);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="container header-inner">
        <Link to="/" className="brand">
          <Mark className="brand__mark" />
          <span className="brand__text">
            The State <em>Hotel</em>
          </span>
        </Link>

        <nav className="primary-nav" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/about" || item.to === "/stay" || item.to === "/dining" || item.to === "/visit"}
              className={({ isActive }) =>
                `nav-link${isActive ? " is-active" : ""}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <CtaLink
            href={hotel.officialSite}
            target="_blank"
            size="sm"
            className="header-cta"
          >
            Reserve
          </CtaLink>
          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="menu-toggle__bars" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      <div
        className="scroll-progress"
        style={{ "--scroll-progress": progress } as React.CSSProperties}
        aria-hidden="true"
      />

      {menuOpen ? (
        <div
          className="mobile-menu"
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          ref={menuRef}
        >
          <div className="mobile-menu__inner">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `mobile-menu__link${isActive ? " is-active" : ""}`
                }
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
                <span aria-hidden="true">0{NAV_ITEMS.indexOf(item) + 1}</span>
              </NavLink>
            ))}
          </div>
          <div className="mobile-menu__foot">
            <p className="mobile-menu__note">
              Four-star stay · 1501 2nd Ave, Seattle
            </p>
            <CtaLink
              href={hotel.officialSite}
              target="_blank"
              size="sm"
              variant="primary"
            >
              Reserve
            </CtaLink>
          </div>
          <button
            type="button"
            className="menu-toggle"
            style={{ marginInline: "auto", marginTop: 18 }}
            aria-label="Close menu"
            onClick={() => {
              setMenuOpen(false);
              toggleRef.current?.focus();
            }}
          >
            <span className="menu-toggle__bars" aria-hidden="true">
              <X />
            </span>
          </button>
        </div>
      ) : null}
    </header>
  );
}
