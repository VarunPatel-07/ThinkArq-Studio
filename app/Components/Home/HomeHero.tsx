import Image from "next/image";
import Link from "next/link";
import { CSSProperties } from "react";
import { HiArrowRight } from "react-icons/hi";
import HeroSpotlight from "./HeroSpotlight";

const LOGOS = [
  { src: "/associates-logos/amazon.png", alt: "Amazon" },
  { src: "/associates-logos/orbit-ai.png", alt: "Orbit AI" },
  { src: "/associates-logos/dribbble.png", alt: "Dribbble" },
  { src: "/associates-logos/hubspot.png", alt: "HubSpot" },
  { src: "/associates-logos/netflix.png", alt: "Netflix" },
  { src: "/associates-logos/orbitrms.png", alt: "OrbitRMS" },
  { src: "/associates-logos/notion.png", alt: "Notion" },
  { src: "/associates-logos/zoom.png", alt: "Zoom" },
];

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

function OrbitBadge() {
  return (
    <Link
      href="#contact-us"
      aria-label="Book a consultation"
      className="home-orbit home-press relative grid place-items-center w-[132px] h-[132px] lg:w-[156px] lg:h-[156px] shrink-0">
      <svg viewBox="0 0 160 160" className="home-orbit-text absolute inset-0 w-full h-full" aria-hidden="true">
        <defs>
          <path id="home-orbit-path" d="M80,80 m-62,0 a62,62 0 1,1 124,0 a62,62 0 1,1 -124,0" />
        </defs>
        <text className="font-space-grotesk fill-white/70 text-[11px] font-medium uppercase">
          <textPath href="#home-orbit-path" textLength="388" lengthAdjust="spacing">
            Book a consultation • Book a consultation •
          </textPath>
        </text>
      </svg>
      <span className="home-orbit-core grid place-items-center w-14 h-14 lg:w-16 lg:h-16 rounded-full bg-[#B9FF66] text-[#191A23]">
        <HiArrowRight className="w-6 h-6" aria-hidden="true" />
      </span>
    </Link>
  );
}

function HomeHero() {
  return (
    <section className="relative mx-2 md:mx-3 rounded-[28px] md:rounded-[40px] bg-[#0E0F15] text-white overflow-hidden isolate min-h-[calc(100svh-102px)] flex flex-col">
      {/* Decorative layers */}
      <div className="home-hero-grid absolute inset-0 -z-10" aria-hidden="true" />
      <div
        className="absolute -z-10 -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-[#B9FF66]/10 blur-3xl"
        aria-hidden="true"
      />
      <HeroSpotlight />

      <div className="home-wrap w-full flex-1 flex flex-col pt-8 md:pt-12 pb-10">
        {/* Top row */}
        <div className="home-rise flex flex-wrap items-center justify-between gap-4" style={d(0)}>
          <p className="font-space-grotesk inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-[11px] sm:text-xs font-medium uppercase tracking-[0.18em] text-white/80">
            <span className="home-dot w-2 h-2 rounded-full bg-[#B9FF66]" aria-hidden="true" />
            AI Development · Data Engineering · Digital Marketing
          </p>
          <p className="hidden md:block font-space-grotesk text-xs uppercase tracking-[0.18em] text-white/50">
            Serving the USA &amp; Europe
          </p>
        </div>

        {/* Headline */}
        <div className="flex-1 flex items-center py-10 md:py-14">
          <div className="w-full flex items-end justify-between gap-8">
            <h1 className="font-space-grotesk font-bold leading-[0.86] tracking-[-0.05em] text-[clamp(4.5rem,13vw,12rem)]">
              <span className="home-line">
                <span style={d(100)}>Think.</span>
              </span>
              <span className="home-line md:pl-[0.9em]">
                <span style={d(190)}>Build.</span>
              </span>
              <span className="home-line md:pl-[0.35em]">
                <span style={d(260)} className="text-[#B9FF66]">
                  Disrupt.
                  <span className="home-caret" aria-hidden="true" />
                </span>
              </span>
            </h1>
            <div className="hidden md:block home-rise mb-4" style={d(700)}>
              <OrbitBadge />
            </div>
          </div>
        </div>

        {/* Copy + CTAs */}
        <div className="grid md:grid-cols-12 gap-8 items-end">
          <p
            className="home-rise md:col-span-6 lg:col-span-5 font-space-grotesk text-base md:text-lg leading-relaxed text-white/65"
            style={d(450)}>
            At Think Arq, we blend creativity with intelligence — sleek UI/UX, robust web and software, AI and
            data-driven insight, and growth-focused marketing that helps businesses scale smarter.
          </p>
          <div
            className="home-rise md:col-span-6 lg:col-span-7 flex flex-wrap items-center md:justify-end gap-3"
            style={d(540)}>
            <Link
              href="#contact-us"
              className="home-btn home-press font-space-grotesk inline-flex items-center gap-3 rounded-full bg-[#B9FF66] pl-7 pr-2 py-2 text-base md:text-lg font-semibold text-[#191A23]">
              Book a consultation
              <span className="grid place-items-center w-10 h-10 rounded-full bg-[#191A23] text-[#B9FF66]">
                <HiArrowRight className="home-btn-arrow w-5 h-5" aria-hidden="true" />
              </span>
            </Link>
            <Link
              href="/services"
              className="home-press font-space-grotesk inline-flex items-center rounded-full border border-white/20 px-7 py-[17px] text-base md:text-lg font-medium text-white hover:bg-white hover:text-[#191A23]">
              Explore services
            </Link>
          </div>
        </div>
      </div>

      {/* Logo marquee */}
      <div className="border-t border-white/10">
        <div className="home-wrap flex items-center gap-8 py-5">
          <span className="hidden lg:block shrink-0 font-space-grotesk text-xs uppercase tracking-[0.18em] text-white/40">
            Associated with
          </span>
          <div className="home-marquee overflow-hidden flex-1">
            <div className="home-marquee-track" style={{ "--speed": "38s" } as CSSProperties}>
              {[0, 1].map((group) => (
                <div key={group} className="flex shrink-0 items-center" aria-hidden={group === 1}>
                  {LOGOS.map((logo) => (
                    <div key={`${group}-${logo.src}`} className="flex items-center justify-center w-40 md:w-48 h-10">
                      <Image
                        src={logo.src}
                        alt={group === 0 ? logo.alt : ""}
                        width={110}
                        height={42}
                        className="h-7 w-auto object-contain brightness-0 invert opacity-50"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeHero;
