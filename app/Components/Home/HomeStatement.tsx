import Link from "next/link";
import { CSSProperties } from "react";
import { HiArrowRight } from "react-icons/hi";
import Reveal from "./Reveal";

const WORDS = ["Think", "Build", "Disrupt", "Scale", "Automate", "Grow"];

function Band({ reverse = false, outline = false }: { reverse?: boolean; outline?: boolean }) {
  return (
    <div className="home-marquee-track" data-reverse={reverse} style={{ "--speed": "48s" } as CSSProperties}>
      {[0, 1].map((group) => (
        <div key={group} className="flex shrink-0 items-center">
          {WORDS.map((word) => (
            <span
              key={`${group}-${word}`}
              className={`flex items-center gap-8 md:gap-12 pr-8 md:pr-12 font-space-grotesk font-bold tracking-[-0.04em] text-5xl md:text-7xl lg:text-8xl ${
                outline ? "home-outline-text" : ""
              }`}>
              {word}
              <svg viewBox="0 0 24 24" className="w-8 h-8 md:w-12 md:h-12 shrink-0" aria-hidden="true">
                <path
                  d="M12 0 L14.2 9.8 L24 12 L14.2 14.2 L12 24 L9.8 14.2 L0 12 L9.8 9.8 Z"
                  fill={outline ? "#B9FF66" : "currentColor"}
                />
              </svg>
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

function HomeStatement() {
  return (
    <section aria-labelledby="home-cta-title">
      {/* Two crossing bands — decorative */}
      <div className="relative overflow-hidden py-16 md:py-24" aria-hidden="true">
        <div className="bg-[#191A23] py-5 md:py-7 rotate-[2.5deg] scale-105">
          <Band reverse outline />
        </div>
        <div className="relative bg-[#B9FF66] text-[#191A23] py-5 md:py-7 -rotate-[2deg] scale-105 -mt-6 md:-mt-8 shadow-[0_30px_60px_-20px_rgba(25,26,35,0.35)]">
          <Band />
        </div>
      </div>

      <div className="home-wrap pb-4 md:pb-8">
        <Reveal className="mx-auto max-w-3xl text-center flex flex-col items-center">
          <h2
            id="home-cta-title"
            className="font-space-grotesk font-bold tracking-[-0.04em] leading-[0.95] text-[clamp(2.5rem,6vw,4.75rem)] text-[#191A23]">
            Let’s make things happen.
          </h2>
          <p className="mt-6 max-w-xl font-space-grotesk text-base md:text-lg leading-relaxed text-[#191A23]/65">
            Connect with Think Arq to explore how our web, AI, data, and marketing solutions can elevate your brand and
            accelerate growth.
          </p>
          <Link
            href="#contact-us"
            aria-label="Get your free proposal"
            className="home-btn home-press mt-10 font-space-grotesk inline-flex items-center gap-3 rounded-full bg-[#191A23] pl-7 pr-2 py-2 text-base md:text-lg font-semibold text-white">
            Get your free proposal
            <span className="grid place-items-center w-10 h-10 rounded-full bg-[#B9FF66] text-[#191A23]">
              <HiArrowRight className="home-btn-arrow w-5 h-5" aria-hidden="true" />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export default HomeStatement;
