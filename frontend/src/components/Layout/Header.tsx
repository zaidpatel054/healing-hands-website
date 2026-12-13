import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowLeft, ChevronDown, Menu, X } from "lucide-react";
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

  const mobileBackInfo = (() => {
    if (pathname.startsWith("/specialities/")) {
      return {
        to: ROUTES.specialities,
        label: pickText(SHARED_COPY.navSpecialities, lang),
      };
    }
    if (pathname.startsWith("/treatments/")) {
      return {
        to: ROUTES.treatments,
        label: lang === "kn" ? "ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ" : "Surgeries",
      };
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
      <div className="hidden min-[1360px]:flex mx-auto w-full max-w-[1360px] items-center justify-between gap-gutter-md px-gutter-xl py-3">
        <Link to={ROUTES.home} className="flex items-center gap-3 shrink-0">
            <img
              src={OPTIMIZED_LOGO}
              srcSet={OPTIMIZED_LOGO_SRCSET}
              sizes="176px"
              width={400}
              height={362}
              alt={pickText(SHARED_COPY.hospitalLogoAlt, lang)}
              loading="eager"
              decoding="async"
              className="h-11 w-auto object-contain"
            />
          <div className="flex flex-col">
            <span className="font-headline text-title-md text-brand-navy leading-tight">
              {pickText(SHARED_COPY.brandName, lang)}
            </span>
            <span className="font-label text-label-sm text-secondary tracking-wide">
              {pickText(SHARED_COPY.brandSub, lang)}
            </span>
          </div>
        </Link>

        <nav
          ref={navRef}
          aria-label={pickText(SHARED_COPY.a11yPrimaryNav, lang)}
          className="flex items-center gap-2"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const active = isNavItemActive(item.to);
            const hasChildren = Boolean(item.children && item.children.length > 0);
            const isOpen = openDropdown === item.to;

            if (!hasChildren) {
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === ROUTES.home}
                  className={`font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ${
                    active
                      ? "text-primary border-b-2 border-primary pb-0.5"
                      : "text-on-surface-variant hover:text-primary"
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
                <div className="flex items-center gap-0.5">
                  <NavLink
                    to={item.to}
                    className={`font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ${
                      active
                        ? "text-primary border-b-2 border-primary pb-0.5"
                        : "text-on-surface-variant hover:text-primary"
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
                    onClick={() =>
                      setDropdownState((prev) =>
                        prev && prev.key === item.to && prev.path === pathname
                          ? null
                          : { key: item.to, path: pathname }
                      )
                    }
                    className="p-0.5 text-on-surface-variant hover:text-primary cursor-pointer"
                  >
                    <ChevronDown
                      size={15}
                      className={`transition-transform duration-state-change ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                {isOpen && item.children && (
                  <div className="absolute left-0 top-full pt-2 z-50 min-w-60">
                    <div className="rounded-lg border border-outline-variant bg-surface py-2 shadow-lg flex flex-col">
                      {item.children.map((child, idx) => (
                        <Link
                          key={child.to}
                          to={child.to}
                          onClick={() => setDropdownState(null)}
                          className={`px-4 py-2 font-label text-label-md transition-colors duration-state-change ${
                            idx === 0
                              ? "text-primary font-semibold border-b border-outline-variant mb-1 pb-2.5"
                              : pathname === child.to
                                ? "bg-surface-container-low text-primary"
                                : "text-on-surface hover:bg-surface-container-low hover:text-primary"
                          }`}
                        >
                          {pickText(child.label, lang)}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-md shrink-0">
          <div
            className="inline-flex items-center rounded-full border border-outline-variant bg-surface-container-low p-1"
            role="group"
            aria-label={pickText(SHARED_COPY.a11yLanguageSwitcher, lang)}
          >
            <button
              type="button"
              onClick={() => setLanguage("en")}
              aria-pressed={lang === "en"}
              className={`-my-2.5 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-3 py-1 font-label text-label-sm transition-colors duration-state-change cursor-pointer ${
                lang === "en"
                  ? "bg-primary text-on-primary"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage("kn")}
              aria-pressed={lang === "kn"}
              className={`-my-2.5 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-3 py-1 font-label text-label-sm transition-colors duration-state-change cursor-pointer ${
                lang === "kn"
                  ? "bg-primary text-on-primary"
                  : "text-on-surface-variant hover:text-on-surface"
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
            className="inline-flex items-center justify-center gap-gutter-sm rounded bg-primary px-gutter-lg py-3 font-label text-label-lg text-on-primary shadow-sm transition-colors duration-state-change ease-state-change hover:bg-on-primary-container whitespace-nowrap"
          >
            <span>{pickText(SHARED_COPY.ctaBookShort, lang)}</span>
          </Link>
        </div>
      </div>

      {/* MOBILE & TABLET HEADER — up to 1359px */}
      <div className="min-[1360px]:hidden">
        <div className="flex items-center justify-between gap-gutter-sm px-gutter-md py-3">
          {mobileBackInfo ? (
            <Link
              to={mobileBackInfo.to}
              className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary min-w-0"
            >
              <ArrowLeft size={18} className="shrink-0" aria-hidden="true" />
              <span className="truncate">{mobileBackInfo.label}</span>
            </Link>
          ) : (
            <Link to={ROUTES.home} className="flex items-center gap-2.5 min-w-0">
            <img
              src={OPTIMIZED_LOGO}
              srcSet={OPTIMIZED_LOGO_SRCSET}
              sizes="120px"
              width={400}
              height={362}
              alt={pickText(SHARED_COPY.hospitalLogoShortAlt, lang)}
              loading="eager"
              decoding="async"
              className="h-9 w-auto shrink-0 object-contain"
            />
              <div className="flex flex-col min-w-0">
                <span className="font-headline text-title-md text-brand-navy leading-tight truncate">
                  {pickText(SHARED_COPY.brandName, lang)}
                </span>
                <span className="font-label text-label-sm text-secondary leading-tight truncate">
                  {pickText(SHARED_COPY.brandSub, lang)}
                </span>
              </div>
            </Link>
          )}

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
