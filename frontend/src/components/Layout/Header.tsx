import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowLeft, ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { ROUTES } from "../../config/hospital";
import {
  OPTIMIZED_LOGO,
  OPTIMIZED_LOGO_SRCSET,
} from "../../config/optimizedImages";
import { useLanguage } from "../../context/useLanguage";
import { SHARED_COPY, pickText } from "../../data/i18n";
import { MOBILE_DRAWER_ITEMS, PRIMARY_NAV_ITEMS } from "../../data/navigation";

export function Header() {
  const { lang, setLanguage } = useLanguage();
  const { pathname } = useLocation();
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null);
  const [dropdownState, setDropdownState] = useState<{
    key: string;
    path: string;
  } | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  const mobileMenuOpen = mobileMenuPath === pathname;
  const openDropdown =
    dropdownState && dropdownState.path === pathname ? dropdownState.key : null;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdownState(null);
        setMobileMenuPath(null);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setDropdownState(null);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  /**
   * Parents for the compact header. Reduced to a plain back arrow so the brand
   * lockup, which is the home affordance, can stay visible at every width.
   * Derived from the route rather than history, so visitors arriving from a
   * search result still get a sensible destination.
   */
  const mobileBackInfo = (() => {
    if (pathname.startsWith(`${ROUTES.specialities}/`)) {
      return { to: ROUTES.specialities, label: SHARED_COPY.navSpecialities };
    }
    if (pathname.startsWith(`${ROUTES.treatments}/`)) {
      return { to: ROUTES.treatments, label: SHARED_COPY.navTreatments };
    }
    if (pathname !== ROUTES.home) {
      return { to: ROUTES.home, label: SHARED_COPY.navHome };
    }
    return null;
  })();

  const isNavItemActive = (to: string) => {
    if (to === ROUTES.home) return pathname === "/";
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-outline-variant bg-surface">
      {/* DESKTOP HEADER — only from 1360px, where the full navigation row fits */}
      <div className="hidden min-[1360px]:grid mx-auto w-full max-w-[1360px] grid-cols-[auto_1fr_auto] items-center gap-gutter-lg px-gutter-lg min-[1440px]:px-gutter-xl py-3.5">
        <Link to={ROUTES.home} className="flex shrink-0 items-center gap-3">
          <img
            src={OPTIMIZED_LOGO}
            srcSet={OPTIMIZED_LOGO_SRCSET}
            sizes="176px"
            width={400}
            height={362}
            alt={pickText(SHARED_COPY.hospitalLogoAlt, lang)}
            loading="eager"
            decoding="async"
            className="h-10 w-auto object-contain"
          />
          <div className="flex flex-col">
            <span className="font-headline text-title-md leading-tight text-brand-navy">
              {pickText(SHARED_COPY.brandName, lang)}
            </span>
            <span className="mt-0.5 font-label text-label-sm tracking-[0.08em] text-secondary">
              {pickText(SHARED_COPY.brandSub, lang)}
            </span>
          </div>
        </Link>

        <nav
          ref={navRef}
          aria-label={pickText(SHARED_COPY.a11yPrimaryNav, lang)}
          className="flex min-w-0 items-center justify-center gap-0.5 min-[1440px]:gap-1"
        >
          {PRIMARY_NAV_ITEMS.map((item, index) => {
            const active = isNavItemActive(item.to);
            const hasChildren = Boolean(item.children && item.children.length > 0);
            const isOpen = openDropdown === item.to;
            const menuId = `nav-dropdown-${index}`;

            if (!hasChildren) {
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === ROUTES.home}
                  className={`inline-flex items-center whitespace-nowrap rounded-full px-3 py-2 font-label text-label-md transition-colors duration-state-change min-[1440px]:px-3.5 ${
                    active
                      ? "bg-surface-container text-brand-navy"
                      : "text-on-surface-variant hover:bg-surface-container-low hover:text-brand-navy"
                  }`}
                >
                  {pickText(item.label, lang)}
                </NavLink>
              );
            }

            return (
              <div
                key={item.to}
                className="relative"
                onMouseEnter={() =>
                  setDropdownState({ key: item.to, path: pathname })
                }
                onMouseLeave={() => setDropdownState(null)}
              >
                <div
                  className={`flex items-center rounded-full transition-colors duration-state-change ${
                    active || isOpen
                      ? "bg-surface-container"
                      : "hover:bg-surface-container-low"
                  }`}
                >
                  <NavLink
                    to={item.to}
                    className={`inline-flex items-center whitespace-nowrap py-2 pl-3 pr-1 font-label text-label-md transition-colors duration-state-change min-[1440px]:pl-3.5 ${
                      active || isOpen
                        ? "text-brand-navy"
                        : "text-on-surface-variant hover:text-brand-navy"
                    }`}
                  >
                    {pickText(item.label, lang)}
                  </NavLink>
                  <button
                    type="button"
                    aria-label={
                      lang === "kn"
                        ? `${item.label.kn} ಮೆನು ತೆರೆಯಿರಿ ಅಥವಾ ಮುಚ್ಚಿ`
                        : `Toggle ${item.label.en} menu`
                    }
                    aria-expanded={isOpen}
                    aria-controls={menuId}
                    onClick={() =>
                      setDropdownState((prev) =>
                        prev && prev.key === item.to && prev.path === pathname
                          ? null
                          : { key: item.to, path: pathname }
                      )
                    }
                    className={`mr-1 inline-flex h-8 w-6 items-center justify-center rounded-full transition-colors duration-state-change hover:text-brand-navy cursor-pointer min-[1440px]:mr-1.5 ${
                      active || isOpen
                        ? "text-brand-navy"
                        : "text-on-surface-variant"
                    }`}
                  >
                    <ChevronDown
                      size={16}
                      className={`transition-transform duration-state-change ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                {isOpen && item.children && (
                  <div
                    id={menuId}
                    className="absolute left-0 top-full z-50 pt-2"
                  >
                    <div className="flex w-max min-w-60 flex-col rounded-xl border border-outline-variant bg-surface p-2 shadow-[0_20px_45px_-20px_rgba(10,59,125,0.35)]">
                      <span className="px-3 pb-1 pt-1.5 font-label text-label-sm uppercase tracking-[0.1em] text-secondary">
                        {pickText(item.label, lang)}
                      </span>
                      {item.children.map((child) => (
                        <Link
                          key={child.to}
                          to={child.to}
                          onClick={() => setDropdownState(null)}
                          className={`rounded-lg px-3 py-2.5 font-label text-label-md transition-colors duration-state-change ${
                            pathname === child.to
                              ? "bg-surface-container text-brand-navy"
                              : "text-on-surface hover:bg-surface-container-low hover:text-brand-navy"
                          }`}
                        >
                          {pickText(child.label, lang)}
                        </Link>
                      ))}
                      <Link
                        to={item.to}
                        onClick={() => setDropdownState(null)}
                        className="mt-1 flex items-center justify-between gap-3 rounded-lg border-t border-outline-variant px-3 pb-1.5 pt-2.5 font-label text-label-sm text-primary transition-colors duration-state-change hover:bg-surface-container-low"
                      >
                        <span>{lang === "kn" ? "ಎಲ್ಲವನ್ನೂ ನೋಡಿ" : "View all"}</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-gutter-lg">
          <div
            className="inline-flex items-center rounded-full border border-outline-variant bg-surface"
            role="group"
            aria-label={pickText(SHARED_COPY.a11yLanguageSwitcher, lang)}
          >
            <button
              type="button"
              onClick={() => setLanguage("en")}
              aria-pressed={lang === "en"}
              className={`inline-flex min-h-11 items-center justify-center rounded-l-full px-3.5 font-label text-label-sm transition-colors duration-state-change cursor-pointer ${
                lang === "en"
                  ? "bg-surface-container text-brand-navy"
                  : "text-on-surface-variant hover:bg-surface-container-low hover:text-brand-navy"
              }`}
            >
              EN
            </button>
            <span aria-hidden="true" className="h-4 w-px bg-outline-variant" />
            <button
              type="button"
              onClick={() => setLanguage("kn")}
              aria-pressed={lang === "kn"}
              className={`inline-flex min-h-11 items-center justify-center rounded-r-full px-3.5 font-label text-label-sm transition-colors duration-state-change cursor-pointer ${
                lang === "kn"
                  ? "bg-surface-container text-brand-navy"
                  : "text-on-surface-variant hover:bg-surface-container-low hover:text-brand-navy"
              }`}
            >
              ಕನ್ನಡ
            </button>
          </div>

          <Link
            to={ROUTES.contact}
            data-component-id="button-primary"
            data-component-type="button"
            data-component-variant="primary"
            className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded bg-primary px-5 py-2.5 font-label text-label-lg text-on-primary shadow-sm transition-colors duration-state-change ease-state-change hover:bg-on-primary-container"
          >
            <span>{pickText(SHARED_COPY.ctaBookShort, lang)}</span>
          </Link>
        </div>
      </div>

      {/* MOBILE & TABLET HEADER — up to 1359px */}
      <div className="min-[1360px]:hidden">
        <div className="flex items-center justify-between gap-gutter-sm px-gutter-md py-3">
          <div className="flex min-w-0 items-center gap-1 min-[400px]:gap-2">
            {mobileBackInfo && (
              <Link
                to={mobileBackInfo.to}
                aria-label={
                  lang === "kn"
                    ? `${pickText(mobileBackInfo.label, lang)} — ಹಿಂದಕ್ಕೆ ಹೋಗಿ`
                    : `Back to ${pickText(mobileBackInfo.label, lang)}`
                }
                className="-ml-3 inline-flex h-11 w-10 shrink-0 items-center justify-center rounded-full text-primary transition-colors duration-state-change ease-state-change hover:bg-surface-container-low active:bg-surface-container min-[400px]:w-11"
              >
                <ArrowLeft size={20} aria-hidden="true" />
              </Link>
            )}
            <Link
              to={ROUTES.home}
              className="flex min-h-11 min-w-0 items-center gap-1 min-[400px]:gap-2"
            >
              <img
                src={OPTIMIZED_LOGO}
                srcSet={OPTIMIZED_LOGO_SRCSET}
                sizes="120px"
                width={400}
                height={362}
                alt={pickText(SHARED_COPY.hospitalLogoShortAlt, lang)}
                loading="eager"
                decoding="async"
                className="h-8 w-auto shrink-0 object-contain min-[400px]:h-9"
              />
              <div className="hidden min-w-0 flex-col min-[340px]:flex">
                <span className="font-headline text-[14px] text-brand-navy leading-tight truncate min-[400px]:text-title-md">
                  {pickText(SHARED_COPY.brandName, lang)}
                </span>
                <span
                  className={`font-label text-label-sm text-secondary leading-tight truncate ${
                    mobileBackInfo ? "hidden min-[400px]:block" : ""
                  }`}
                >
                  {pickText(SHARED_COPY.brandSub, lang)}
                </span>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <div
              className="inline-flex items-center rounded-full border border-outline-variant bg-surface-container-low p-0.5"
              role="group"
              aria-label={pickText(SHARED_COPY.a11yLanguageSwitcher, lang)}
            >
              <button
                type="button"
                onClick={() => setLanguage("en")}
                aria-pressed={lang === "en"}
                className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-3 py-1 font-label text-label-sm transition-colors duration-state-change cursor-pointer ${
                  lang === "en"
                    ? "bg-primary text-on-primary"
                    : "text-on-surface-variant"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage("kn")}
                aria-pressed={lang === "kn"}
                className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-3 py-1 font-label text-label-sm transition-colors duration-state-change cursor-pointer ${
                  lang === "kn"
                    ? "bg-primary text-on-primary"
                    : "text-on-surface-variant"
                }`}
              >
                ಕನ್ನಡ
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                setMobileMenuPath((prev) => (prev === pathname ? null : pathname))
              }
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-drawer"
              aria-label={
                mobileMenuOpen
                  ? pickText(SHARED_COPY.a11yCloseMenu, lang)
                  : pickText(SHARED_COPY.a11yOpenMenu, lang)
              }
              data-component-id="button-icon"
              data-component-type="button"
              data-component-variant="icon"
              className="inline-flex h-10 w-10 items-center justify-center rounded border border-outline-variant bg-surface text-on-surface cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X size={20} aria-hidden="true" />
              ) : (
                <Menu size={20} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-drawer"
            aria-label="Mobile Navigation"
            className="border-t border-outline-variant bg-surface px-gutter-md py-gutter-md"
          >
            <div className="flex flex-col gap-gutter-xs">
              {MOBILE_DRAWER_ITEMS.map((item) => {
                const active = isNavItemActive(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileMenuPath(null)}
                    className={`rounded px-3 py-2 font-label text-label-lg transition-colors duration-state-change ${
                      active
                        ? "text-primary bg-surface-container-low"
                        : "text-on-surface hover:bg-surface-container-low"
                    }`}
                  >
                    {pickText(item.label, lang)}
                  </Link>
                );
              })}
              <Link
                to={ROUTES.contact}
                onClick={() => setMobileMenuPath(null)}
                data-component-id="button-primary"
                data-component-type="button"
                data-component-variant="primary"
                className="mt-gutter-xs inline-flex items-center justify-center rounded bg-primary px-gutter-lg py-3 font-label text-label-lg text-on-primary shadow-sm transition-colors duration-state-change hover:bg-on-primary-container"
              >
                {pickText(SHARED_COPY.ctaBook, lang)}
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
