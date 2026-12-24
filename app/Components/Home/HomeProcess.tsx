import Link from "next/link";
import { HiArrowRight } from "react-icons/hi";
import { WorkingProcessArray } from "@/app/Constant/WorkingProcessArray";
import { SectionLabel } from "./HomeDisciplines";
import Reveal from "./Reveal";

function HomeProcess() {
  return (
    <section
      className="mx-2 md:mx-3 rounded-[28px] md:rounded-[40px] bg-[#0E0F15] text-white overflow-clip"
      aria-labelledby="home-process-title">
      <div className="home-wrap py-20 md:py-28 lg:py-36">
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-12">
          {/* Sticky intro */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <SectionLabel index="02" label="Process" dark />
                <h2
                  id="home-process-title"
                  className="mt-6 font-space-grotesk font-bold tracking-[-0.04em] leading-[0.95] text-[clamp(2.5rem,5vw,4.5rem)]">
                  From first call to <span className="text-[#B9FF66]">measurable impact.</span>
                </h2>
                <p className="mt-6 font-space-grotesk text-base md:text-lg leading-relaxed text-white/60 max-w-md">
                  A proven, results-driven process — discovery and strategy, design, development, AI integration and
                  continuous optimisation — so every project delivers real business outcomes.
                </p>
                <Link
                  href="#contact-us"
                  className="home-btn home-press mt-10 font-space-grotesk inline-flex items-center gap-3 rounded-full bg-[#B9FF66] pl-7 pr-2 py-2 text-base md:text-lg font-semibold text-[#191A23]">
                  Start a project
                  <span className="grid place-items-center w-10 h-10 rounded-full bg-[#191A23] text-[#B9FF66]">
                    <HiArrowRight className="home-btn-arrow w-5 h-5" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            </div>
          </div>

          {/* Steps */}
          <ol className="lg:col-span-7">
            {WorkingProcessArray.map((step) => (
              <li key={step.id} className="border-t border-white/10 last:border-b">
                <Reveal className="grid grid-cols-[3.5rem_1fr] md:grid-cols-[6.5rem_1fr] gap-5 md:gap-8 py-8 md:py-10">
                  <span
                    className="home-step-num font-space-grotesk font-bold tracking-[-0.05em] leading-none tabular-nums text-4xl md:text-6xl text-white/20"
                    aria-hidden="true">
                    {String(step.id).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-space-grotesk text-xl md:text-2xl font-semibold tracking-[-0.02em]">
                      {step.question}
                    </h3>
                    <p className="mt-3 font-space-grotesk text-[15px] md:text-base leading-relaxed text-white/55">
                      {step.answer}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default HomeProcess;
