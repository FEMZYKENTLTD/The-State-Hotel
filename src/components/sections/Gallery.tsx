import { useRef, useState } from "react";
import { galleryItems } from "@/data/hotel";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Lightbox } from "@/components/gallery/Lightbox";

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const open = (index: number, element: HTMLButtonElement) => {
    triggerRef.current = element;
    setActiveIndex(index);
  };

  const close = () => {
    setActiveIndex(null);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  };

  const step = (direction: 1 | -1) => {
    setActiveIndex((current) => {
      if (current === null) return current;
      return (current + direction + galleryItems.length) % galleryItems.length;
    });
  };

  const activeItem = activeIndex === null ? null : galleryItems[activeIndex];

  return (
    <section className="section" aria-labelledby="gallery-title">
      <div className="container">
        <Reveal>
          <SectionLabel number="04" label="Gallery" />
          <div className="section-head">
            <h2 id="gallery-title" className="display h-section">
              Surfaces, light and skyline.
            </h2>
            <p className="lede">
              A small, considered edit of images that set the tone for a stay in
              downtown Seattle — colour, texture and the edge of the water.
            </p>
          </div>
        </Reveal>

        <div className="gallery">
          {galleryItems.map((item, index) => (
            <Reveal as="div" className="gallery__slot" delay={index * 110} key={item.id}>
              <button
                type="button"
                className="gallery__item"
                aria-haspopup="dialog"
                onClick={(event) => open(index, event.currentTarget)}
              >
                <span className="gallery__frame">
                  <img
                    src={item.image}
                    alt={`${item.title} — illustrative imagery`}
                    width={1200}
                    height={900}
                    loading="lazy"
                  />
                </span>
                <span className="gallery__caption">
                  <span className="gallery__title">{item.title}</span>
                  <span className="gallery__hint">View image</span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal delay={160}>
          <p className="gallery__note">
            These are atmospheric, illustrative images created for this concept
            — not photographs of the property. The hotel&apos;s live gallery is
            available through its Google Maps listing.
          </p>
        </Reveal>

        {activeItem ? (
          <Lightbox
            item={activeItem}
            position={`${activeIndex! + 1} / ${galleryItems.length}`}
            onClose={close}
            onPrev={() => step(-1)}
            onNext={() => step(1)}
          />
        ) : null}
      </div>
    </section>
  );
}
