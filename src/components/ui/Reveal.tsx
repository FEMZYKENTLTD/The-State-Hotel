import { createElement, useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  as?: keyof HTMLElementTagNameMap;
  delay?: number;
  className?: string;
  threshold?: number;
};

/**
 * Fades an element in once it enters the viewport. The element keeps its own
 * tag so reveal wrappers never disturb grid or flex layouts.
 */
export function Reveal({
  children,
  as = "div",
  delay = 0,
  className = "",
  threshold = 0.12,
}: RevealProps) {
  const hostRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
          }
        });
      },
      { threshold, rootMargin: "0px 0px -6% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  const style = { "--reveal-delay": `${delay}ms` } as React.CSSProperties;
  const Tag = as as unknown as React.ElementType;
  const props = {
    ref: hostRef as never,
    className: `reveal ${inView ? "is-in" : ""} ${className}`.trim(),
    style,
  } as never;

  return createElement(Tag, props, children) as ReactNode;
}
