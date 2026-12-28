"use client";
import Link from "next/link";
import { useState } from "react";
import { HiArrowRight } from "react-icons/hi";
import { prettify } from "../Helper/ui";
import { ServicesArrayInterface } from "../interface/interface";
import CommanSectionHeader from "./Common/CommanSectionHeader";
import Reveal from "./Home/Reveal";

const ITEMS_PER_LOAD = 6;
const PREVIEW_COUNT = 6;
const STAGGER = [0, 70, 120];

/** First paragraph of the service description, as plain text. */
const summary = (d: string | string[] | undefined) =>
  (Array.isArray(d) ? d[0] : d ?? "")
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim();

function OurServices({
  title,
  description,
  ServicesData,
  showPreviewOnly = false,
  hideHeader = false,
}: {
  title?: string;
  description?: string;
  ServicesData: ServicesArrayInterface[];
  showPreviewOnly?: boolean;
  hideHeader?: boolean;
}) {
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_LOAD);
  const visibleServices = showPreviewOnly ? ServicesData.slice(0, PREVIEW_COUNT) : ServicesData.slice(0, visibleCount);

  return (
    <div className="w-full">
      {!hideHeader ? (
        <CommanSectionHeader
          title={title || "Services"}
          description={
            description ||
            "At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:"
          }
        />
      ) : null}

      <ul className={`grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5 ${hideHeader ? "" : "pt-12 md:pt-16"}`}>
        {visibleServices?.map((services, index) => (
          <li key={services?.id}>
            <Reveal className="h-full" delay={STAGGER[index % 3]}>
              <Link
                href={services?.href}
                target={services?.target}
                title={services?.services_title}
                className="svc-card group relative flex h-full min-h-[280px] flex-col justify-between gap-10 overflow-hidden rounded-[28px] bg-[#F3F3F3] p-6 md:p-7 text-[#191A23]">
                <div className="flex items-start justify-between">
                  <span className="svc-muted font-space-grotesk text-sm font-medium tabular-nums text-[#191A23]/40">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="svc-arrow grid place-items-center w-11 h-11 rounded-full bg-[#191A23] text-[#B9FF66]">
                    <HiArrowRight className="w-5 h-5" aria-hidden="true" />
                  </span>
                </div>
                <div>
                  <h3 className="font-space-grotesk text-2xl md:text-[28px] font-semibold leading-tight tracking-[-0.02em]">
                    {prettify(services?.text)}
                  </h3>
                  {summary(services?.services_description) ? (
                    <p className="svc-muted mt-3 line-clamp-3 font-space-grotesk text-[15px] leading-relaxed text-[#191A23]/60">
                      {summary(services?.services_description)}
                    </p>
                  ) : null}
                  <span className="sr-only">{`Learn more about ${services?.services_title}`}</span>
                </div>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>

      {showPreviewOnly && ServicesData.length > PREVIEW_COUNT && (
        <div className="w-full flex justify-center mt-12">
          <Link
            href="/services"
            className="home-press font-space-grotesk inline-flex items-center rounded-full bg-[#191A23] px-8 py-4 text-lg font-semibold text-white hover:bg-[#2a2b36]">
            View all services
          </Link>
        </div>
      )}

      {!showPreviewOnly && visibleCount < ServicesData.length && (
        <div className="w-full flex flex-col items-center gap-3 mt-12">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + ITEMS_PER_LOAD)}
            className="home-press font-space-grotesk inline-flex items-center rounded-full bg-[#191A23] px-8 py-4 text-lg font-semibold text-white hover:bg-[#2a2b36] cursor-pointer">
            Load more
          </button>
          <span className="font-space-grotesk text-sm text-[#191A23]/45 tabular-nums">
            Showing {visibleCount} of {ServicesData.length}
          </span>
        </div>
      )}
    </div>
  );
}

export default OurServices;
