import Link from "next/link";
import { CSSProperties, ReactNode } from "react";
import HeroSpotlight from "../Home/HeroSpotlight";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/** Dark, compact hero for index pages (services, hire, sitemap, legal). */
function PageHeader({
  title,
  description,
  crumbs = [],
  children,
}: {
  title: ReactNode;
  description?: ReactNode;
  crumbs?: { label: string; href?: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden mx-2 md:mx-3 rounded-[28px] md:rounded-[40px] bg-[#0E0F15] text-white">
      <div className="home-hero-grid absolute inset-0 -z-10" aria-hidden="true" />
      <div
        className="absolute -z-10 -top-40 -right-32 w-[520px] h-[520px] rounded-full bg-[#B9FF66]/10 blur-3xl"
        aria-hidden="true"
      />
      <HeroSpotlight />

      <div className="home-wrap pt-14 md:pt-20 pb-14 md:pb-20">
        {crumbs.length > 0 ? (
          <nav aria-label="Breadcrumb" className="home-rise" style={d(0)}>
            <ol className="flex flex-wrap items-center gap-2 font-space-grotesk text-sm text-white/45">
              <li>
                <Link href="/" className="transition-colors duration-150 hover:text-white">
                  Home
                </Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-2">
                  <span aria-hidden="true">/</span>
                  {c.href ? (
                    <Link href={c.href} className="transition-colors duration-150 hover:text-white">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-white/80" aria-current="page">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <div className="mt-10 md:mt-16 grid lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <h1
            className="home-rise lg:col-span-8 font-space-grotesk font-bold tracking-[-0.05em] leading-[0.92] text-balance text-[clamp(3rem,8vw,7rem)]"
            style={d(80)}>
            {title}
          </h1>
          {description ? (
            <p
              className="home-rise lg:col-span-4 font-space-grotesk text-base md:text-lg leading-relaxed text-white/60"
              style={d(200)}>
              {description}
            </p>
          ) : null}
        </div>
        {children ? (
          <div className="home-rise mt-10" style={d(280)}>
            {children}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export default PageHeader;
