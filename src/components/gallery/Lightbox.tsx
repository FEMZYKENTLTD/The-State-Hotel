import { useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryItem } from "@/data/hotel";
import { useFocusTrap } from "@/hooks/useFocusTrap";

type LightboxProps = {
  item: GalleryItem;
  position: string;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
};

export function Lightbox({ item, position, onClose, onPrev, onNext }: LightboxProps) {
  const panelRef = useFocusTrap<HTMLDivElement>(true);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowLeft") {
        onPrev();
      } else if (event.key === "ArrowRight") {
        onNext();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose, onPrev, onNext]);

  return (
    <>
      {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions */}
      <div
        className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} — image viewer`}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="lightbox__panel" ref={panelRef}>
        <div className="lightbox__media">
          <img src={item.image} alt={`${item.title} — illustrative imagery`} />
        </div>
        <div className="lightbox__bar">
          <p className="lightbox__caption">
            {item.title}
            <span className="lightbox__meta"> {position}</span>
          </p>
          <button type="button" className="lightbox__close" onClick={onClose} aria-label="Close viewer">
            <X aria-hidden="true" />
          </button>
        </div>
        <div className="lightbox__controls">
          <button type="button" className="btn btn--on-dark btn--sm" onClick={onPrev}>
            <ChevronLeft className="btn__icon" aria-hidden="true" />
            Previous
          </button>
          <button type="button" className="btn btn--on-dark btn--sm" onClick={onNext}>
            Next
            <ChevronRight className="btn__icon" aria-hidden="true" />
          </button>
        </div>
      </div>
      </div>
    </>
  );
}
