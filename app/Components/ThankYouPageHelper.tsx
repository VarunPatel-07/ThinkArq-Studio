"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CSSProperties, useEffect, useRef } from "react";
import { FiCheck } from "react-icons/fi";
import { HiArrowRight } from "react-icons/hi";

export default function ThankYouPageHelper() {
  const searchParams = useSearchParams();
  const hasRedirected = useRef(false);
  useEffect(() => {
    const source = searchParams.get("source");

    const navigationEntry = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;

    const isReload = navigationEntry?.type === "reload";

    if (isReload && !source) {
      window.location.replace("/");
      return;
    }

    if (source) {
      window.history.replaceState(null, "", "/thank-you");
    }
  }, []);

  return (
    <section className="relative isolate overflow-hidden mx-2 md:mx-3 rounded-[28px] md:rounded-[40px] bg-[#0E0F15] text-white min-h-[calc(100svh-104px)] flex items-center">
      <div className="home-hero-grid absolute inset-0 -z-10" aria-hidden="true" />
      <div
        className="absolute -z-10 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[640px] rounded-full bg-[#B9FF66]/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="home-wrap py-20 flex flex-col items-center text-center">
        <span
          className="home-rise grid place-items-center w-20 h-20 rounded-full bg-[#B9FF66] text-[#191A23] shadow-[0_0_0_10px_rgb(185_255_102/0.12)]"
          style={{ "--d": "0ms" } as CSSProperties}>
          <FiCheck className="w-9 h-9" strokeWidth={2.5} aria-hidden="true" />
        </span>
        <h1
          className="home-rise mt-10 font-space-grotesk font-bold tracking-[-0.05em] leading-[0.92] text-[clamp(3.5rem,10vw,8rem)]"
          style={{ "--d": "100ms" } as CSSProperties}>
          Thank <span className="text-[#B9FF66]">you.</span>
        </h1>
        <p
          className="home-rise mt-6 max-w-lg font-space-grotesk text-base md:text-lg leading-relaxed text-white/60"
          style={{ "--d": "200ms" } as CSSProperties}>
          Your message has been received. Our team will review it and respond within 24–48 hours.
        </p>
        <div className="home-rise mt-10 flex flex-wrap justify-center gap-3" style={{ "--d": "280ms" } as CSSProperties}>
          <Link
            href="/"
            className="home-btn home-press font-space-grotesk inline-flex items-center gap-3 rounded-full bg-[#B9FF66] pl-7 pr-2 py-2 text-base md:text-lg font-semibold text-[#191A23]">
            Back to home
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
    </section>
  );
}
