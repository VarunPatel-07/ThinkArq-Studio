import Image from "next/image";
import Link from "next/link";
import { HiArrowRight } from "react-icons/hi";
import { TfiLinkedin } from "react-icons/tfi";
import { OurTeamIntroSection } from "@/app/Constant/OurTeamIntro";
import { SectionLabel } from "./HomeDisciplines";
import HeroSpotlight from "./HeroSpotlight";
import Reveal from "./Reveal";

const FACTS = [
  { label: "Role", value: "Founder & CEO" },
  { label: "Focus", value: "AI · Data · Growth" },
  { label: "Serving", value: "USA & Europe" },
];

function HomeTeam() {
  const founder = OurTeamIntroSection[0];
  if (!founder) return null;
  const firstName = founder.name.split(" ")[0];

  return (
    <section className="home-wrap py-24 md:py-32 lg:py-40" aria-labelledby="home-team-title">
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end">
        <Reveal className="lg:col-span-7">
          <SectionLabel index="03" label="Team" />
          <h2
            id="home-team-title"
            className="mt-6 font-space-grotesk font-bold tracking-[-0.04em] leading-[0.95] text-[clamp(2.5rem,6vw,5rem)] text-[#191A23]">
            The mind behind the work.
          </h2>
        </Reveal>
        <Reveal className="lg:col-span-5" delay={120}>
          <p className="font-space-grotesk text-base md:text-lg leading-relaxed text-[#191A23]/65">
            Think Arq is led by its founder, {founder.name} — building with one mission: Think, Build, and Disrupt.
          </p>
        </Reveal>
      </div>

      <Reveal className="mt-14 md:mt-20">
        <article className="home-team-card relative isolate overflow-hidden rounded-[28px] md:rounded-[40px] bg-[#0E0F15] text-white">
          {/* Atmosphere */}
          <div className="home-hero-grid absolute inset-0 -z-10" aria-hidden="true" />
          <div
            className="absolute -z-10 -top-32 -left-32 w-[460px] h-[460px] rounded-full bg-[#B9FF66]/12 blur-3xl"
            aria-hidden="true"
          />
          <HeroSpotlight />
          <span
            className="home-outline-text pointer-events-none absolute -z-10 -bottom-[0.18em] right-[-0.04em] font-space-grotesk font-bold leading-none tracking-[-0.06em] text-[clamp(7rem,24vw,22rem)] opacity-[0.16] select-none"
            aria-hidden="true">
            {firstName}
          </span>

          <div className="relative grid lg:grid-cols-12 gap-12 p-7 sm:p-10 md:p-14 lg:p-16">
            {/* Identity */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="relative w-fit">
                <div className="absolute inset-0 rounded-full bg-[#B9FF66]/30 blur-2xl" aria-hidden="true" />
                <div className="relative grid place-items-center w-36 h-36 md:w-40 md:h-40 rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-sm">
                  <Image
                    src={founder.imagePath}
                    alt={founder.name}
                    width={106}
                    height={103}
                    className="home-team-photo w-[106px] h-auto"
                  />
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <span className="font-space-grotesk text-xs font-semibold uppercase tracking-[0.18em] rounded-full bg-[#B9FF66] px-3 py-1 text-[#191A23]">
                  {founder.designation}
                </span>
                {founder.linkedinUrl?.trim() ? (
                  <Link
                    href={founder.linkedinUrl}
                    target="_blank"
                    aria-label={`${founder.name} on LinkedIn`}
                    className="home-press grid place-items-center w-8 h-8 rounded-full bg-white/10 text-[#B9FF66] hover:bg-white/20">
                    <TfiLinkedin className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                ) : null}
              </div>
              <h3 className="mt-4 font-space-grotesk font-bold tracking-[-0.04em] leading-[0.95] text-5xl md:text-6xl">
                {founder.name}
              </h3>
              <p className="mt-5 max-w-sm font-space-grotesk text-base md:text-lg leading-relaxed text-white/60">
                {founder.description}
              </p>
            </div>

            {/* Vision */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-12">
              <div>
                <p className="font-space-grotesk text-xs md:text-sm uppercase tracking-[0.2em] text-white/45 flex items-center gap-3">
                  <span className="h-px w-10 bg-[#B9FF66]" aria-hidden="true" />
                  The vision
                </p>
                <p className="mt-6 font-space-grotesk font-bold tracking-[-0.04em] leading-[0.98] text-[clamp(2.25rem,4.4vw,3.75rem)]">
                  A studio built to <span className="text-[#B9FF66]">think</span>,{" "}
                  <span className="text-[#B9FF66]">build</span> and <span className="text-[#B9FF66]">disrupt</span>{" "}
                  — for every client, every launch.
                </p>
              </div>

              <div>
                <dl className="grid sm:grid-cols-3 border-t border-white/10">
                  {FACTS.map((fact) => (
                    <div key={fact.label} className="py-5 sm:pr-6 border-b sm:border-b-0 border-white/10">
                      <dt className="font-space-grotesk text-xs uppercase tracking-[0.18em] text-white/40">
                        {fact.label}
                      </dt>
                      <dd className="mt-2 font-space-grotesk text-lg font-semibold">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
                <Link
                  href="/about-us"
                  className="home-btn home-press mt-6 font-space-grotesk inline-flex items-center gap-3 rounded-full bg-[#B9FF66] pl-7 pr-2 py-2 text-base md:text-lg font-semibold text-[#191A23]">
                  More about Think Arq
                  <span className="grid place-items-center w-10 h-10 rounded-full bg-[#191A23] text-[#B9FF66]">
                    <HiArrowRight className="home-btn-arrow w-5 h-5" aria-hidden="true" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </article>
      </Reveal>
    </section>
  );
}

export default HomeTeam;
