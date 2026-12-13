import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { useLocation } from "react-router-dom";
import { buildWhatsAppUrl } from "../../config/hospital";
import { useLanguage } from "../../context/useLanguage";
import { SHARED_COPY, pickText } from "../../data/i18n";

export function FloatingWhatsApp() {
  const { lang } = useLanguage();
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);

  // The control is fixed over the bottom-right corner, so only show it while
  // that corner is clear. It stays hidden over the hero (where the
  // representative-image caption sits) and over the footer, which keeps it
  // from covering either.
  useEffect(() => {
    let observer: IntersectionObserver | null = null;
    let frame = 0;
    let attempts = 0;
    let cancelled = false;
    const blocking = new Set<Element>();

    const connect = () => {
      if (cancelled) return;
      const hero = document.querySelector("#main-content section");
      const footer = document.querySelector("footer");

      // Routes are lazy-loaded, so the page content can mount a frame or two
      // after this layout effect runs.
      if (!hero && attempts < 60) {
        attempts += 1;
        frame = requestAnimationFrame(connect);
        return;
      }

      const targets = [hero, footer].filter(Boolean) as Element[];
      if (targets.length === 0 || typeof IntersectionObserver === "undefined") {
        setVisible(true);
        return;
      }

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) blocking.add(entry.target);
            else blocking.delete(entry.target);
          }
          setVisible(blocking.size === 0);
        },
        // Only the lower band of the viewport is treated as "blocked", which
        // is the area the fixed control covers.
        { rootMargin: "-85% 0px 0px 0px" }
      );

      for (const target of targets) observer.observe(target);
    };

    connect();

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [pathname]);

  return (
    <a
      href={buildWhatsAppUrl(
        "Hello Healing Hands Hospital, I would like to enquire about a consultation."
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={pickText(SHARED_COPY.a11yChatWhatsApp, lang)}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-[calc(1.5rem_+_env(safe-area-inset-bottom,0px))] right-[calc(1.5rem_+_env(safe-area-inset-right,0px))] z-50 hidden h-12 w-12 items-center justify-center rounded-full bg-secondary text-on-secondary shadow-lg transition-opacity duration-state-change hover:bg-on-secondary-container md:inline-flex lg:h-auto lg:w-auto lg:gap-gutter-sm lg:px-5 lg:py-3.5 ${
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <MessageCircle size={20} aria-hidden="true" />
      <span className="hidden lg:inline">{pickText(SHARED_COPY.ctaWhatsApp, lang)}</span>
    </a>
  );
}
