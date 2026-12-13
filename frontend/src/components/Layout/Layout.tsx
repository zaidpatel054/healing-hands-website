import { useEffect, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "../../context/useLanguage";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { FloatingWhatsApp } from "./FloatingWhatsApp";
import { MobileStickyBar } from "./MobileStickyBar";

export function Layout({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation();
  const { lang } = useLanguage();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname, hash]);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface pb-[calc(5rem_+_env(safe-area-inset-bottom,0px))] md:pb-0">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-primary focus:px-4 focus:py-2 focus:text-on-primary focus:font-label focus:text-label-md"
      >
        {lang === "kn" ? "ಮುಖ್ಯ ವಿಷಯಕ್ಕೆ ಹೋಗಿ" : "Skip to main content"}
      </a>
      <Header />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileStickyBar />
    </div>
  );
}
