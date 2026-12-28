"use client";

import Link from "next/link";
import { CSSProperties } from "react";
import { HiArrowRight } from "react-icons/hi";
import HeroSpotlight from "../Home/HeroSpotlight";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/** "Hire Vibe Coder: Build Scalable…" → lime lead-in + white remainder. */
function Title({ text }: { text: string }) {
  const i = text.indexOf(":");
  if (i === -1) return <>{text}</>;
  return (
    <>
      <span className="text-[#B9FF66]">{text.slice(0, i + 1)}</span> {text.slice(i + 1).trim()}
    </>
  );
}

function CommanHeroSection({
  title,
  descriptions,
}: {
  /** Kept for callers; illustrations were removed from the design. */
  heroImage?: string;
  title: string;
  descriptions: string | string[];
}) {
  const paragraphs = Array.isArray(descriptions) ? descriptions : [descriptions];

  return (
    <section className="relative isolate overflow-hidden mx-2 md:mx-3 rounded-[28px] md:rounded-[40px] bg-[#0E0F15] text-white">
      <div className="home-hero-grid absolute inset-0 -z-10" aria-hidden="true" />
      <div
        className="absolute -z-10 -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-[#B9FF66]/10 blur-3xl"
        aria-hidden="true"
      />
      <HeroSpotlight />

      <div className="home-wrap py-14 md:py-20 lg:py-24">
        <div>
          <div className="max-w-5xl">
            <h1
              className="home-rise font-space-grotesk font-bold tracking-[-0.045em] leading-[0.98] text-balance text-[clamp(2.6rem,6vw,5.5rem)]"
              style={d(60)}>
              <Title text={title} />
            </h1>
            <div className="home-rise mt-8 flex flex-col gap-4 max-w-2xl" style={d(180)}>
              {paragraphs.map((item, index) => (
                <p
                  key={index}
                  className="font-space-grotesk text-base md:text-lg leading-relaxed text-white/60 [&_strong]:text-white [&_b]:text-white [&_a]:text-[#B9FF66] [&_a]:underline"
                  dangerouslySetInnerHTML={{ __html: item }}
                />
              ))}
            </div>
            <div className="home-rise mt-10 flex flex-wrap items-center gap-3" style={d(280)}>
              <Link
                href="/contact"
                className="home-btn home-press font-space-grotesk inline-flex items-center gap-3 rounded-full bg-[#B9FF66] pl-7 pr-2 py-2 text-base md:text-lg font-semibold text-[#191A23]">
                Book a consultation
                <span className="grid place-items-center w-10 h-10 rounded-full bg-[#191A23] text-[#B9FF66]">
                  <HiArrowRight className="home-btn-arrow w-5 h-5" aria-hidden="true" />
                </span>
              </Link>
              <Link
                href="/services"
                className="home-press font-space-grotesk inline-flex items-center rounded-full border border-white/20 px-7 py-[17px] text-base md:text-lg font-medium text-white hover:bg-white hover:text-[#191A23]">
                All services
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default CommanHeroSection;
