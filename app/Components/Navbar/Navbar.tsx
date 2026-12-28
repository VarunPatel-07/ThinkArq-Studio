"use client";
import ThinkArqLogo from "@/app/Assets/Images/think-arq-logo.webp";
import { ContactUsSectionInfo } from "@/app/Constant/CotactUsInfo";
import { HirePageArray } from "@/app/Constant/HirePagesArray";
import { NavbarLinks } from "@/app/Constant/NavbarConstant";
import { SocialMediaLinksArray } from "@/app/Constant/SocialMediaConstant";
import { cx, prettify } from "@/app/Helper/ui";
import { NavbarLinksInterface } from "@/app/interface/interface";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CSSProperties, useCallback, useEffect, useRef, useState } from "react";
import { HiArrowRight, HiChevronDown } from "react-icons/hi";

/* -------------------------------------------------------------------------- */
/* Data                                                                       */
/* -------------------------------------------------------------------------- */

// Nicer names for the service groups. Links still come from NavbarConstant.
const GROUP_TITLES: Record<string, string> = {
  "ai-ml": "AI & Machine Learning",
  data: "Data & Analytics",
  "digital-marketing-services": "Design & Marketing",
};
const GROUP_ORDER = ["ai-ml", "data", "digital-marketing-services"];

const CONTACT_LINK = NavbarLinks.find((l) => l.id === "contact");
const MAIN_LINKS = NavbarLinks.filter((l) => l.id !== "contact");
const SERVICES = NavbarLinks.find((l) => l.id === "services");
const SERVICE_GROUPS = (SERVICES?.dropDown ?? [])
  .slice()
  .sort((a, b) => GROUP_ORDER.indexOf(a.id) - GROUP_ORDER.indexOf(b.id));

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const isActive = (pathname: string, link: NavbarLinksInterface): boolean => {
  if (link.href === "/") return pathname === "/";
  if (pathname === link.href || pathname.startsWith(`${link.href}/`)) return true;
  return link.dropDown.some((child) => isActive(pathname, child));
};

/* -------------------------------------------------------------------------- */
/* Desktop panels                                                             */
/* -------------------------------------------------------------------------- */

function MenuLink({ href, label, active, onNavigate }: { href: string; label: string; active: boolean; onNavigate: () => void }) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={cx(
        "nav-menu-link font-space-grotesk flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-[15px] font-medium transition-colors duration-150",
        active ? "bg-[#B9FF66]/45 text-[#191A23]" : "text-[#191A23]/75 hover:bg-[#F3F3F3] hover:text-[#191A23]"
      )}>
      <span>{prettify(label)}</span>
      <HiArrowRight className="nav-link-arrow w-4 h-4 shrink-0 -rotate-45" aria-hidden="true" />
    </Link>
  );
}

function ServicesPanel({ pathname, onNavigate }: { pathname: string; onNavigate: () => void }) {
  return (
    <div className="grid grid-cols-[minmax(230px,270px)_1fr] gap-2 p-2">
      <Link
        href="/services"
        onClick={onNavigate}
        className="nav-feature nav-panel-item relative isolate overflow-hidden rounded-[22px] bg-[#0E0F15] p-7 text-white flex flex-col justify-between min-h-[320px]"
        style={d(0)}>
        <div className="home-hero-grid absolute inset-0 -z-10" aria-hidden="true" />
        <div
          className="absolute -z-10 -bottom-24 -right-24 w-64 h-64 rounded-full bg-[#B9FF66]/20 blur-3xl"
          aria-hidden="true"
        />
        <div>
          <p className="font-space-grotesk text-[28px] font-bold leading-[1.02] tracking-[-0.03em]">
            Three disciplines. <span className="text-[#B9FF66]">One studio.</span>
          </p>
          <p className="mt-4 font-space-grotesk text-sm leading-relaxed text-white/55">
            AI, data and growth marketing — designed, built and shipped by one team.
          </p>
        </div>
        <span className="font-space-grotesk inline-flex items-center gap-3 text-[15px] font-semibold">
          Explore all services
          <span className="grid place-items-center w-9 h-9 rounded-full bg-[#B9FF66] text-[#191A23]">
            <HiArrowRight className="nav-feature-arrow w-4 h-4" aria-hidden="true" />
          </span>
        </span>
      </Link>

      <div className="grid grid-cols-[1.15fr_1fr_1fr] gap-3 p-4">
        {SERVICE_GROUPS.map((group, i) => (
          <div key={group.id} className="nav-panel-item" style={d([40, 80, 110][i] ?? 110)}>
            <p className="px-3 pb-3 font-space-grotesk text-[11px] font-semibold uppercase tracking-[0.16em] text-[#191A23]/40">
              {GROUP_TITLES[group.id] ?? group.label}
            </p>
            <ul className="flex flex-col gap-0.5">
              {group.dropDown.map((item) => (
                <li key={item.id}>
                  <MenuLink
                    href={item.href}
                    label={item.label}
                    active={pathname === item.href}
                    onNavigate={onNavigate}
                  />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function HirePanel({ pathname, onNavigate }: { pathname: string; onNavigate: () => void }) {
  return (
    <div className="p-2">
      <div className="grid grid-cols-2 gap-2">
        {HirePageArray.map((item, i) => {
          const active = pathname === item.href;
          const tagline = item.services_title?.split(":")[1]?.trim();
          return (
            <Link
              key={item.id}
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              style={d([0, 50][i] ?? 80)}
              className={cx(
                "nav-feature nav-panel-item group flex flex-col justify-between gap-8 rounded-[20px] p-5 transition-colors duration-150",
                active ? "bg-[#B9FF66]" : "bg-[#F3F3F3] hover:bg-[#ECECEC]"
              )}>
              <span className="grid place-items-center w-10 h-10 rounded-full bg-[#191A23] text-[#B9FF66]">
                <HiArrowRight className="nav-feature-arrow w-4 h-4" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-space-grotesk text-lg font-semibold tracking-[-0.02em] text-[#191A23]">
                  {item.text}
                </span>
                {tagline ? (
                  <span className="mt-1 block font-space-grotesk text-sm leading-snug text-[#191A23]/55">
                    {tagline}
                  </span>
                ) : null}
              </span>
            </Link>
          );
        })}
      </div>
      <Link
        href="/hire"
        onClick={onNavigate}
        className="nav-menu-link nav-panel-item mt-2 flex items-center justify-between rounded-xl px-4 py-3 font-space-grotesk text-sm font-semibold text-[#191A23]/70 hover:bg-[#F3F3F3] hover:text-[#191A23] transition-colors duration-150"
        style={d(90)}>
        See all hiring options
        <HiArrowRight className="nav-link-arrow w-4 h-4" aria-hidden="true" />
      </Link>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Mobile sheet                                                               */
/* -------------------------------------------------------------------------- */

function MobileSheet({
  open,
  pathname,
  onNavigate,
}: {
  open: boolean;
  pathname: string;
  onNavigate: () => void;
}) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const toggle = (id: string) => setExpanded((cur) => (cur === id ? null : id));

  return (
    <div
      id="mobile-menu"
      className="nav-sheet md:hidden fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-[#0E0F15] text-white"
      data-open={open}
      inert={!open}>
      <div className="home-hero-grid pointer-events-none fixed inset-0 -z-0" aria-hidden="true" />
      <div className="relative min-h-full flex flex-col px-5 pt-[104px] pb-10">
        <ul className="flex flex-col">
          {MAIN_LINKS.map((link, i) => {
            const active = isActive(pathname, link);
            const hasChildren = link.dropDown.length > 0;
            const isOpen = expanded === link.id;
            const big = "font-space-grotesk text-[2.6rem] leading-none font-bold tracking-[-0.04em]";
            return (
              <li key={link.id} className="nav-sheet-item border-b border-white/10" style={d(80 + i * 45)}>
                {hasChildren ? (
                  <>
                    <button
                      type="button"
                      onClick={() => toggle(link.id)}
                      aria-expanded={isOpen}
                      aria-controls={`m-${link.id}`}
                      className={cx("w-full flex items-center justify-between py-5", big, active && "text-[#B9FF66]")}>
                      {link.label}
                      <span
                        className={cx(
                          "grid place-items-center w-10 h-10 rounded-full border border-white/15 transition-transform duration-300",
                          isOpen && "rotate-45"
                        )}
                        aria-hidden="true">
                        <svg viewBox="0 0 16 16" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                          <path d="M8 2v12M2 8h12" />
                        </svg>
                      </span>
                    </button>
                    <div id={`m-${link.id}`} className="nav-acc" data-open={isOpen}>
                      <div>
                        <div className="pb-6 flex flex-col gap-6">
                          {(link.id === "services" ? SERVICE_GROUPS : [link]).map((group) => (
                            <div key={group.id}>
                              {link.id === "services" ? (
                                <p className="pb-2 font-space-grotesk text-[11px] font-semibold uppercase tracking-[0.16em] text-white/40">
                                  {GROUP_TITLES[group.id] ?? group.label}
                                </p>
                              ) : null}
                              <ul className="flex flex-col">
                                {group.dropDown.map((item) => (
                                  <li key={item.id}>
                                    <Link
                                      href={item.href}
                                      onClick={onNavigate}
                                      aria-current={pathname === item.href ? "page" : undefined}
                                      className={cx(
                                        "flex items-center justify-between py-2 font-space-grotesk text-base",
                                        pathname === item.href ? "text-[#B9FF66]" : "text-white/75"
                                      )}>
                                      {prettify(item.label)}
                                      <HiArrowRight className="w-4 h-4 -rotate-45 opacity-50" aria-hidden="true" />
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                          <Link
                            href={link.href}
                            onClick={onNavigate}
                            className="w-fit inline-flex items-center gap-2 font-space-grotesk text-sm font-semibold text-[#B9FF66]">
                            {link.id === "services" ? "All services" : "All hiring options"}
                            <HiArrowRight className="w-4 h-4" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <Link
                    href={link.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={cx("flex items-center justify-between py-5", big, active && "text-[#B9FF66]")}>
                    {link.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>

        <div className="nav-sheet-item mt-auto pt-12 flex flex-col gap-8" style={d(320)}>
          {CONTACT_LINK ? (
            <Link
              href={CONTACT_LINK.href}
              onClick={onNavigate}
              className="home-press font-space-grotesk inline-flex items-center justify-between rounded-full bg-[#B9FF66] pl-7 pr-2 py-2 text-lg font-semibold text-[#191A23]">
              Start a project
              <span className="grid place-items-center w-11 h-11 rounded-full bg-[#191A23] text-[#B9FF66]">
                <HiArrowRight className="w-5 h-5" aria-hidden="true" />
              </span>
            </Link>
          ) : null}
          <div className="flex items-center justify-between gap-4">
            {ContactUsSectionInfo.map((info) => (
              <a key={info.id} href={info.link} className="font-space-grotesk text-sm text-white/60 break-all">
                {info.value}
              </a>
            ))}
            <div className="flex items-center gap-2">
              {SocialMediaLinksArray.map((s) => (
                <Link
                  key={s.label}
                  href={s.link}
                  target={s.target}
                  aria-label={s.value}
                  className="grid place-items-center w-9 h-9 rounded-full bg-white/10 text-white">
                  {s.icon}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Navbar                                                                     */
/* -------------------------------------------------------------------------- */

function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [instant, setInstant] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pill, setPill] = useState({ x: 0, w: 0, visible: false, instant: true });
  const [hireLeft, setHireLeft] = useState<number | null>(null);

  const headerRef = useRef<HTMLElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const openRef = useRef<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openedAt = useRef(0);

  const clear = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };

  const show = useCallback((id: string | null) => {
    clear();
    const prev = openRef.current;
    // Moving straight from one open menu to another: swap without re-animating.
    setInstant(prev !== null && id !== null && prev !== id);
    if (id && id !== prev) openedAt.current = Date.now();
    openRef.current = id;
    setOpen(id);
  }, []);

  const closeSoon = useCallback(() => {
    clear();
    timer.current = setTimeout(() => show(null), 160);
  }, [show]);

  const lockBody = (lock: boolean) => document.getElementById("body")?.classList.toggle("fixed-body", lock);

  const closeAll = useCallback(() => {
    show(null);
    setMobileOpen(false);
    lockBody(false);
  }, [show]);

  const toggleMobile = () => {
    const next = !mobileOpen;
    setMobileOpen(next);
    lockBody(next);
  };

  // Scrolled state for the bar's background.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape, click outside, and leaving mobile width.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const current = openRef.current;
      if (current) {
        show(null);
        headerRef.current?.querySelector<HTMLButtonElement>(`[data-trigger="${current}"]`)?.focus();
      }
      setMobileOpen(false);
      lockBody(false);
    };
    const onDown = (e: PointerEvent) => {
      if (openRef.current && !headerRef.current?.contains(e.target as Node)) show(null);
    };
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = () => {
      if (mq.matches) {
        setMobileOpen(false);
        lockBody(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    mq.addEventListener("change", onMq);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
      mq.removeEventListener("change", onMq);
      clear();
      lockBody(false);
    };
  }, [show]);

  const movePill = (el: HTMLElement) => {
    setPill((p) => ({ x: el.offsetLeft, w: el.offsetWidth, visible: true, instant: !p.visible }));
  };

  // Centre the Hire panel under its own trigger.
  const placePanel = (id: string, el: HTMLElement) => {
    if (id !== "hire") return;
    const nav = el.closest("nav");
    if (!nav) return;
    const t = el.getBoundingClientRect();
    setHireLeft(t.left - nav.getBoundingClientRect().left + t.width / 2);
  };

  const onTriggerEnter = (id: string, el: HTMLElement) => {
    movePill(el);
    placePanel(id, el);
    clear();
    if (openRef.current) show(id);
    else timer.current = setTimeout(() => show(id), 70);
  };

  const onTriggerClick = (id: string, el: HTMLElement) => {
    placePanel(id, el);
    // A hover may have opened it a moment ago; don't let the click close it again.
    if (openRef.current === id && Date.now() - openedAt.current > 400) show(null);
    else show(id);
  };

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-50 px-2 md:px-3 pt-2 md:pt-3"
      onMouseEnter={() => {
        if (openRef.current) clear();
      }}
      onMouseLeave={closeSoon}>
      <nav
        aria-label="Main"
        className="nav-shell relative z-[60] mx-auto flex h-16 items-center justify-between rounded-full border border-transparent bg-white/70 pl-5 pr-2 backdrop-blur-xl"
        data-scrolled={scrolled}
        data-open={open !== null || mobileOpen}>
        <Link href="/" onClick={closeAll} aria-label="ThinkArq home" className="home-press shrink-0">
          <Image src={ThinkArqLogo} alt="ThinkArq" width={124} height={44} priority className="h-auto w-[112px] md:w-[124px]" />
        </Link>

        {/* Desktop links */}
        <div
          ref={linksRef}
          className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center"
          onMouseLeave={() => setPill((p) => ({ ...p, visible: false }))}>
          <span
            className="nav-pill"
            data-visible={pill.visible}
            data-instant={pill.instant}
            style={{ width: pill.w, transform: `translateX(${pill.x}px)` }}
            aria-hidden="true"
          />
          {MAIN_LINKS.map((link) => {
            const active = isActive(pathname, link);
            const base =
              "relative font-space-grotesk inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[15px] font-medium transition-colors duration-150";
            const tone = active || open === link.id ? "text-[#191A23]" : "text-[#191A23]/65 hover:text-[#191A23]";
            const dot = active ? (
              <span className="w-1.5 h-1.5 rounded-full bg-[#7ED321] shadow-[0_0_0_3px_rgb(185_255_102/0.5)]" aria-hidden="true" />
            ) : null;

            if (link.dropDown.length === 0) {
              return (
                <Link
                  key={link.id}
                  href={link.href}
                  onClick={closeAll}
                  aria-current={active ? "page" : undefined}
                  onMouseEnter={(e) => {
                    movePill(e.currentTarget);
                    if (openRef.current) closeSoon();
                  }}
                  onFocus={(e) => movePill(e.currentTarget)}
                  className={cx(base, tone)}>
                  {dot}
                  {link.label}
                </Link>
              );
            }

            const isOpen = open === link.id;
            const panelId = `nav-panel-${link.id}`;
            return (
              <div key={link.id}>
                <button
                  type="button"
                  data-trigger={link.id}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onMouseEnter={(e) => onTriggerEnter(link.id, e.currentTarget)}
                  onFocus={(e) => movePill(e.currentTarget)}
                  onClick={(e) => onTriggerClick(link.id, e.currentTarget)}
                  className={cx(base, tone, "cursor-pointer")}>
                  {dot}
                  {link.label}
                  <HiChevronDown className="nav-chevron w-4 h-4 opacity-60" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {CONTACT_LINK ? (
            <Link
              href={CONTACT_LINK.href}
              onClick={closeAll}
              className="home-btn home-press hidden md:inline-flex font-space-grotesk items-center gap-2.5 rounded-full bg-[#191A23] pl-5 pr-1.5 py-1.5 text-[15px] font-semibold text-white">
              Let’s talk
              <span className="grid place-items-center w-9 h-9 rounded-full bg-[#B9FF66] text-[#191A23]">
                <HiArrowRight className="home-btn-arrow w-4 h-4" aria-hidden="true" />
              </span>
            </Link>
          ) : null}
          <button
            type="button"
            onClick={toggleMobile}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="nav-burger home-press md:hidden grid place-items-center w-12 h-12 rounded-full bg-[#191A23] text-white">
            <span className="flex flex-col gap-[5px]" aria-hidden="true">
              <span className="nav-burger-line block h-[2px] w-5 rounded-full bg-current" />
              <span className="nav-burger-line block h-[2px] w-5 rounded-full bg-current" />
            </span>
          </button>
        </div>

        {/* Desktop panels (positioned against the bar) */}
        {SERVICES ? (
          <div className="hidden md:block pointer-events-none absolute left-1/2 top-full w-[min(1180px,calc(100vw-24px))] -translate-x-1/2 pt-3">
            <div
              id={`nav-panel-${SERVICES.id}`}
              role="region"
              aria-label="Services"
              className="nav-panel rounded-[28px] border border-black/[0.06] bg-white shadow-[0_24px_64px_-16px_rgb(25_26_35/0.28)]"
              data-open={open === SERVICES.id}
              data-instant={instant}>
              <ServicesPanel pathname={pathname} onNavigate={closeAll} />
            </div>
          </div>
        ) : null}
        <div
          className="hidden md:block pointer-events-none absolute top-full w-[520px] -translate-x-1/2 pt-3"
          style={{ left: hireLeft ?? "60%" }}>
          <div
            id="nav-panel-hire"
            role="region"
            aria-label="Hire"
            className="nav-panel rounded-[26px] border border-black/[0.06] bg-white shadow-[0_24px_64px_-16px_rgb(25_26_35/0.28)]"
            data-open={open === "hire"}
            data-instant={instant}>
            <HirePanel pathname={pathname} onNavigate={closeAll} />
          </div>
        </div>
      </nav>

      <MobileSheet open={mobileOpen} pathname={pathname} onNavigate={closeAll} />
    </header>
  );
}

export default Navbar;
