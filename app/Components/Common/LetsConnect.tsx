"use client";
import { HiArrowRight } from "react-icons/hi";
import Reveal from "../Home/Reveal";

function LetsConnect({
  data,
  service_id,
}: {
  data: {
    title: string;
    description: string;
    sub_title: string;
    cta_button: string;
    lottieIcon?: string;
  };
  service_id: string;
}) {
  return (
    <Reveal>
      <section className="relative isolate overflow-hidden rounded-[28px] md:rounded-[40px] bg-[#B9FF66] text-[#191A23]">
        <div className="p-7 sm:p-10 md:p-14 lg:p-16">
          <div className="max-w-3xl">
            <h2 className="font-space-grotesk font-bold tracking-[-0.04em] leading-[0.98] text-balance text-[clamp(2.1rem,4.5vw,3.75rem)]">
              {data?.title || "Ready to elevate your business?"}
            </h2>
            {data?.description ? (
              <p
                className="mt-6 max-w-xl font-space-grotesk text-base md:text-lg leading-relaxed text-[#191A23]/70"
                dangerouslySetInnerHTML={{ __html: data.description }}
              />
            ) : null}
            {data?.sub_title ? (
              <p className="mt-6 font-space-grotesk text-lg md:text-xl font-semibold">{data.sub_title}</p>
            ) : null}
            <a
              href={`/contact?service-id=${service_id}`}
              className="home-btn home-press mt-10 font-space-grotesk inline-flex items-center gap-3 rounded-full bg-[#191A23] pl-7 pr-2 py-2 text-base md:text-lg font-semibold text-white">
              {data?.cta_button || "Get in touch"}
              <span className="grid place-items-center w-10 h-10 shrink-0 rounded-full bg-[#B9FF66] text-[#191A23]">
                <HiArrowRight className="home-btn-arrow w-5 h-5" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </section>
    </Reveal>
  );
}

export default LetsConnect;
