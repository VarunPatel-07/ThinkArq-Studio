import Link from "next/link";
import { HiArrowRight } from "react-icons/hi";
import { AiMlServicesDataArray } from "@/app/Constant/Services/Ai-Ml-Services";
import { DataEngineeringServiceArray } from "@/app/Constant/Services/DataEngineeringService";
import { DigitalMarketingServices } from "@/app/Constant/Services/DigitalMarketingServices";
import { ServicesArrayInterface } from "@/app/interface/interface";
import Reveal from "./Reveal";

const cx = (...parts: (string | false | undefined)[]) => parts.filter(Boolean).join(" ");

/** "Ai Ml Development Services" -> "AI ML Development Services" */
const prettify = (label: string) =>
  label
    .trim()
    .replace(/\bAi\b/g, "AI")
    .replace(/\bMl\b/g, "ML")
    .replace(/\bUI-UX\b/g, "UI/UX");

type Discipline = {
  index: string;
  title: string;
  blurb: string;
  services: ServicesArrayInterface[];
  theme: "ink" | "lime" | "paper";
};

const DISCIPLINES: Discipline[] = [
  {
    index: "01",
    title: "AI & Machine Learning",
    blurb: "Custom models, LLMs, agents and chatbots — engineered into the products and workflows you already run.",
    services: AiMlServicesDataArray,
    theme: "ink",
  },
  {
    index: "02",
    title: "Data Engineering",
    blurb: "Pipelines, analytics and visualisation that turn scattered data into decisions your team can act on.",
    services: DataEngineeringServiceArray,
    theme: "lime",
  },
  {
    index: "03",
    title: "Growth & Design",
    blurb: "SEO, paid, social, email and UI/UX design built to bring the right people in — and convert them.",
    services: DigitalMarketingServices,
    theme: "paper",
  },
];

const THEMES = {
  ink: {
    card: "bg-[#191A23] text-white",
    muted: "text-white/55",
    rule: "border-white/12",
    arrow: "bg-white/10 text-white group-hover:bg-[#B9FF66] group-hover:text-[#191A23]",
  },
  lime: {
    card: "bg-[#B9FF66] text-[#191A23]",
    muted: "text-[#191A23]/65",
    rule: "border-[#191A23]/15",
    arrow: "bg-[#191A23]/10 text-[#191A23] group-hover:bg-[#191A23] group-hover:text-[#B9FF66]",
  },
  paper: {
    card: "bg-[#F3F3F3] text-[#191A23]",
    muted: "text-[#191A23]/60",
    rule: "border-[#191A23]/12",
    arrow: "bg-[#191A23]/8 text-[#191A23] group-hover:bg-[#191A23] group-hover:text-white",
  },
};

function SectionLabel({ index, label, dark = false }: { index: string; label: string; dark?: boolean }) {
  return (
    <p
      className={cx(
        "font-space-grotesk text-xs md:text-sm uppercase tracking-[0.2em] flex items-center gap-3",
        dark ? "text-white/50" : "text-[#191A23]/50"
      )}>
      <span className={dark ? "text-[#B9FF66]" : "text-[#191A23]"}>({index})</span>
      <span className={cx("h-px w-10", dark ? "bg-white/30" : "bg-[#191A23]/30")} />
      {label}
    </p>
  );
}

function HomeDisciplines() {
  return (
    <section className="home-wrap py-24 md:py-32 lg:py-40" aria-labelledby="home-services-title">
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end">
        <Reveal className="lg:col-span-7">
          <SectionLabel index="01" label="Services" />
          <h2
            id="home-services-title"
            className="mt-6 font-space-grotesk font-bold tracking-[-0.04em] leading-[0.95] text-[clamp(2.5rem,6vw,5rem)] text-[#191A23]">
            Three disciplines.
            <br />
            <span className="relative inline-block isolate">
              One studio.
              <span
                className="absolute left-0 right-0 bottom-[0.08em] -z-10 h-[0.32em] bg-[#B9FF66] rounded-sm"
                aria-hidden="true"
              />
            </span>
          </h2>
        </Reveal>
        <Reveal className="lg:col-span-5" delay={120}>
          <p className="font-space-grotesk text-base md:text-lg leading-relaxed text-[#191A23]/65">
            At Think Arq, we craft meaningful digital experiences through UI/UX design, web and software development,
            AI-powered systems, data intelligence, and growth-driven marketing — building smarter brands for the
            connected world.
          </p>
        </Reveal>
      </div>

      <div className="mt-14 md:mt-20 grid lg:grid-cols-2 gap-4 md:gap-5">
        {DISCIPLINES.map((discipline, i) => {
          const t = THEMES[discipline.theme];
          // The first discipline has twice the services: give it the full row with a two-column list.
          const featured = i === 0;
          return (
            <Reveal key={discipline.index} delay={[0, 90, 160][i]} className={cx("h-full", featured && "lg:col-span-2")}>
              <article
                className={cx(
                  "h-full rounded-[28px] md:rounded-[36px] p-7 md:p-9 lg:p-10 flex flex-col",
                  featured && "lg:grid lg:grid-cols-12 lg:gap-12",
                  t.card
                )}>
                <div className={cx("flex flex-col", featured && "lg:col-span-5")}>
                  <span className="font-space-grotesk text-sm font-medium tracking-widest">{discipline.index}</span>
                  <h3
                    className={cx(
                      "mt-12 md:mt-16 font-space-grotesk font-bold tracking-[-0.03em] leading-[1.02]",
                      featured ? "text-4xl md:text-5xl lg:text-6xl" : "text-3xl md:text-4xl"
                    )}>
                    {discipline.title}
                  </h3>
                  <p className={cx("mt-4 font-space-grotesk text-base md:text-lg leading-relaxed max-w-md", t.muted)}>
                    {discipline.blurb}
                  </p>
                </div>

                <ul
                  className={cx(
                    "mt-10",
                    featured && "lg:mt-0 lg:col-span-7 lg:self-end sm:grid sm:grid-cols-2 sm:gap-x-8"
                  )}>
                  {discipline.services.map((service) => (
                    <li key={service.id} className={cx("border-t", t.rule)}>
                      <Link
                        href={service.href}
                        target={service.target}
                        title={service.services_title}
                        className="home-row group flex items-center justify-between gap-4 py-3.5 font-space-grotesk text-[15px] md:text-base font-medium">
                        <span className="home-row-label">{prettify(service.text)}</span>
                        <span
                          className={cx(
                            "grid place-items-center w-8 h-8 shrink-0 rounded-full transition-colors duration-200",
                            t.arrow
                          )}>
                          <HiArrowRight className="home-row-arrow w-4 h-4" aria-hidden="true" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mt-12 flex justify-center">
        <Link
          href="/services"
          className="home-btn home-press font-space-grotesk inline-flex items-center gap-3 rounded-full bg-[#191A23] pl-7 pr-2 py-2 text-base md:text-lg font-semibold text-white">
          View all services
          <span className="grid place-items-center w-10 h-10 rounded-full bg-[#B9FF66] text-[#191A23]">
            <HiArrowRight className="home-btn-arrow w-5 h-5" aria-hidden="true" />
          </span>
        </Link>
      </Reveal>
    </section>
  );
}

export { SectionLabel };
export default HomeDisciplines;
