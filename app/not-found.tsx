import Link from "next/link";
import { HiArrowRight } from "react-icons/hi";
import Navbar from "./Components/Navbar/Navbar";
import Footer from "./Components/Footer";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 — Page Not Found | Think Arq",
  description:
    "The page you're looking for doesn't exist. Explore Think Arq's AI development, custom software, and digital marketing services.",
  robots: {
    index: false,
    follow: false,
  },
};

function NotFound() {
  return (
    <div className="w-full h-full overflow-x-clip">
      <Navbar />
      <main className="pt-[88px]">
        <section className="relative isolate overflow-hidden mx-2 md:mx-3 rounded-[28px] md:rounded-[40px] bg-[#0E0F15] text-white min-h-[calc(100svh-104px)] flex items-center">
          <div className="home-hero-grid absolute inset-0 -z-10" aria-hidden="true" />
          <span
            className="home-outline-text pointer-events-none absolute -z-10 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-space-grotesk font-bold leading-none tracking-[-0.06em] text-[clamp(10rem,42vw,36rem)] opacity-25 select-none"
            aria-hidden="true">
            404
          </span>
          <div className="home-wrap py-20 flex flex-col items-center text-center">
            <h1 className="home-rise font-space-grotesk font-bold tracking-[-0.05em] leading-[0.92] text-[clamp(2.75rem,7vw,6rem)]">
              Lost in the <span className="text-[#B9FF66]">build.</span>
            </h1>
            <p className="home-rise mt-6 max-w-md font-space-grotesk text-base md:text-lg leading-relaxed text-white/60">
              The page you’re looking for doesn’t exist.
            </p>
            <div className="home-rise mt-10 flex flex-wrap justify-center gap-3">
              <Link
                href="/"
                className="home-btn home-press font-space-grotesk inline-flex items-center gap-3 rounded-full bg-[#B9FF66] pl-7 pr-2 py-2 text-base md:text-lg font-semibold text-[#191A23]">
                Go back home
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
      </main>
      <Footer />
    </div>
  );
}

export default NotFound;
