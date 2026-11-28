import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import { Logo } from "../ui/Logo";
import { ButtonLink } from "../ui/Button";
import { services } from "../../data/services";
import { site } from "../../data/site";
import { useLockBodyScroll, useScrolled } from "../../lib/hooks";

const nav = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services", children: true },
  { label: "Our Work", to: "/our-work" },
  { label: "About Us", to: "/about" },
  { label: "Reviews", to: "/reviews" },
  { label: "FAQs", to: "/faqs" },
  { label: "Contact", to: "/contact" },
];

const serviceMenu = services.slice(0, 8);

function TopBar() {
  return (
    <div className="max-lg:hidden bg-navy text-white/75">
      <div className="container-wide flex h-10 items-center justify-between text-[0.78rem]">
        <p className="flex items-center gap-2 tracking-wide">
          <span className="inline-block size-1.5 rounded-full bg-burnt" aria-hidden="true" />
          Roofing across Bristol &amp; the BS postcode area — no deposit, pay on completion
        </p>
        <div className="flex items-center gap-6">
          <a href={site.emailHref} className="flex items-center gap-2 transition-colors hover:text-white">
            <Mail className="size-3.5" aria-hidden="true" strokeWidth={1.8} />
            {site.email}
          </a>
          <a href={site.phoneHref} className="flex items-center gap-2 font-semibold text-white transition-colors hover:text-burnt-light">
            <Phone className="size-3.5" aria-hidden="true" strokeWidth={1.8} />
            {site.phoneDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const scrolled = useScrolled(20);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [drawerMounted, setDrawerMounted] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const { pathname } = useLocation();
  const closeTimer = useRef<number | undefined>(undefined);

  useLockBodyScroll(mobileOpen);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  // Mount the drawer while it animates in, unmount it once it has animated out.
  useEffect(() => {
    if (mobileOpen) {
      setDrawerMounted(true);
      return;
    }
    if (!drawerMounted) return;
    const t = window.setTimeout(() => setDrawerMounted(false), 420);
    return () => window.clearTimeout(t);
  }, [mobileOpen, drawerMounted]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const openServices = () => {
    window.clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };
  const scheduleCloseServices = () => {
    closeTimer.current = window.setTimeout(() => setServicesOpen(false), 140);
  };

  const isActive = (to: string) =>
    to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(`${to}/`);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <header
        className={`sticky top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? "bg-ivory/95 shadow-[0_1px_0_rgba(20,35,49,0.08),0_18px_40px_-32px_rgba(20,35,49,0.55)] backdrop-blur-md"
            : "bg-ivory"
        }`}
      >
        <TopBar />
        <div
          className={`container-wide flex items-center justify-between gap-4 transition-all duration-500 ${
            scrolled ? "h-[68px]" : "h-[76px] lg:h-[88px]"
          }`}
        >
          <Logo height={scrolled ? 38 : 42} className="transition-all duration-500" />

          <nav aria-label="Primary" className="max-lg:hidden items-center gap-1 lg:flex">
            {nav.map((item) =>
              item.children ? (
                <div
                  key={item.to}
                  className="relative"
                  onMouseEnter={openServices}
                  onMouseLeave={scheduleCloseServices}
                >
                  <NavLink
                    to={item.to}
                    aria-expanded={servicesOpen}
                    onFocus={openServices}
                    className={({ isActive: a }) =>
                      `group relative flex items-center gap-1 px-3 py-2 text-[0.83rem] font-semibold tracking-tight transition-colors ${
                        a || isActive(item.to) ? "text-burnt" : "text-navy/80 hover:text-navy"
                      }`
                    }
                  >
                    Services
                    <ChevronDown
                      className={`size-3.5 transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""}`}
                      strokeWidth={2.4}
                      aria-hidden="true"
                    />
                    <span
                      className={`absolute inset-x-3 -bottom-0.5 h-px origin-left bg-burnt transition-transform duration-300 ${
                        isActive(item.to) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                      aria-hidden="true"
                    />
                  </NavLink>

                  <div
                    className={`absolute left-1/2 top-full w-[min(94vw,720px)] -translate-x-1/2 pt-3 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      servicesOpen
                        ? "pointer-events-auto translate-y-0 opacity-100"
                        : "pointer-events-none translate-y-1 opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden rounded-sm border border-navy/10 bg-white shadow-[0_30px_70px_-30px_rgba(20,35,49,0.45)]">
                      <div className="grid gap-1 p-3 sm:grid-cols-2">
                        {serviceMenu.map((s) => (
                          <Link
                            key={s.slug}
                            to={s.hasPage ? `/services/${s.slug}` : "/services"}
                            className="group flex flex-col gap-0.5 rounded-sm px-3 py-2.5 transition-colors hover:bg-ivory"
                          >
                            <span className="text-[0.85rem] font-semibold text-navy group-hover:text-burnt">
                              {s.title}
                            </span>
                            <span className="text-[0.72rem] leading-snug text-navy/55">{s.tagline}</span>
                          </Link>
                        ))}
                      </div>
                      <Link
                        to="/services"
                        className="flex items-center justify-between border-t border-navy/10 bg-ivory px-5 py-3.5 text-[0.78rem] font-semibold tracking-wide text-navy transition-colors hover:bg-ivory-dark hover:text-burnt"
                      >
                        View all roofing services in Bristol
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive: a }) =>
                    `group relative px-3 py-2 text-[0.83rem] font-semibold tracking-tight transition-colors ${
                      a ? "text-burnt" : "text-navy/80 hover:text-navy"
                    }`
                  }
                >
                  {({ isActive: a }) => (
                    <>
                      {item.label}
                      <span
                        className={`absolute inset-x-3 -bottom-0.5 h-px origin-left bg-burnt transition-transform duration-300 ${
                          a ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        }`}
                        aria-hidden="true"
                      />
                    </>
                  )}
                </NavLink>
              ),
            )}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={site.phoneHref}
              className="hidden items-center gap-2 whitespace-nowrap rounded-sm border border-navy/20 px-4 py-2.5 text-[0.8rem] font-semibold text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white xl:flex"
            >
              <Phone className="size-3.5" strokeWidth={2} aria-hidden="true" />
              {site.phoneDisplay}
            </a>
            <ButtonLink to="/quote" size="sm" className="max-sm:hidden whitespace-nowrap">
              Request a Free Quote
            </ButtonLink>
            <a
              href={site.phoneHref}
              aria-label={`Call R.S.M. Roofing on ${site.phoneDisplay}`}
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-sm bg-navy text-white sm:hidden"
            >
              <Phone className="size-4" strokeWidth={2} aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-sm border border-navy/20 text-navy transition-colors hover:bg-navy hover:text-white lg:hidden"
            >
              <Menu className="size-5" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* ------------------------------------------------------ mobile drawer */}
      {drawerMounted && (
      <div
        className={`fixed inset-0 z-[60] lg:hidden ${mobileOpen ? "" : "pointer-events-none"}`}
        aria-hidden={!mobileOpen}
      >
        <div
          onClick={() => setMobileOpen(false)}
          className={`absolute inset-0 bg-navy/60 backdrop-blur-[2px] transition-opacity duration-400 ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Main menu"
          aria-hidden={!mobileOpen}
          className={`absolute inset-y-0 right-0 flex w-[min(92vw,400px)] flex-col bg-ivory shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-navy/10 px-5">
            <Logo height={36} withLink={false} />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="inline-flex size-10 items-center justify-center rounded-sm border border-navy/15 text-navy"
            >
              <X className="size-5" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-4">
            <nav aria-label="Mobile" className="flex flex-col">
              {nav.map((item, i) =>
                item.children ? (
                  <div key={item.to} className="border-b border-navy/10">
                    <button
                      type="button"
                      onClick={() => setMobileServicesOpen((v) => !v)}
                      aria-expanded={mobileServicesOpen}
                      className="flex w-full items-center justify-between py-4 text-left font-display text-lg font-bold text-navy"
                    >
                      Services
                      <ChevronDown
                        className={`size-4 transition-transform duration-300 ${mobileServicesOpen ? "rotate-180" : ""}`}
                        aria-hidden="true"
                      />
                    </button>
                    <div
                      className={`grid transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        mobileServicesOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <ul className="mb-3 space-y-0.5">
                          <li>
                            <Link
                              to="/services"
                              className="block rounded-sm bg-navy/[0.04] px-3 py-2.5 text-[0.85rem] font-semibold text-navy"
                            >
                              All services
                            </Link>
                          </li>
                          {services.map((s) => (
                            <li key={s.slug}>
                              <Link
                                to={s.hasPage ? `/services/${s.slug}` : "/services"}
                                className="block rounded-sm px-3 py-2.5 text-[0.85rem] text-navy/70"
                              >
                                {s.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ) : (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === "/"}
                    className={({ isActive }) =>
                      `flex items-center justify-between border-b border-navy/10 py-4 font-display text-lg font-bold transition-colors ${
                        isActive ? "text-burnt" : "text-navy"
                      }`
                    }
                  >
                    {item.label}
                    <span className="text-navy/25" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </NavLink>
                ),
              )}
            </nav>

            <div className="mt-6 space-y-2.5">
              <ButtonLink to="/quote" size="md" className="w-full" withArrow>
                Request a Free Quote
              </ButtonLink>
              <a
                href={site.phoneHref}
                className="flex w-full items-center justify-center gap-2 rounded-sm bg-navy px-5 py-3.5 text-sm font-semibold text-white"
              >
                <Phone className="size-4" aria-hidden="true" /> Call {site.phoneDisplay}
              </a>
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-sm border border-navy/20 px-5 py-3.5 text-sm font-semibold text-navy"
              >
                Message us on WhatsApp
              </a>
            </div>

            <div className="mt-6 rounded-sm border border-navy/10 bg-white p-4 text-[0.8rem] leading-relaxed text-navy/70">
              <p className="font-semibold text-navy">R.S.M. Roofing Bristol</p>
              <p className="mt-1">
                {site.addressLines.join(", ")}
              </p>
              <a href={site.emailHref} className="mt-2 block font-medium text-burnt">
                {site.email}
              </a>
            </div>
          </div>
        </div>
      </div>
      )}
    </>
  );
}
