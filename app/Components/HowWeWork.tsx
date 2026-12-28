import Reveal from "./Home/Reveal";

function HowWeWork({
  data,
  comanSectionTitle,
  comanSectionDescription,
}: {
  data: {
    title: string;
    description: string;
  }[];
  comanSectionTitle: string;
  comanSectionDescription: string;
}) {
  return (
    <section className="home-wrap">
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <h2 className="font-space-grotesk font-bold tracking-[-0.04em] leading-[0.98] text-balance text-[clamp(2.25rem,4.5vw,4rem)] text-[#191A23]">
                {comanSectionTitle}
              </h2>
              {comanSectionDescription ? (
                <p className="mt-6 max-w-md font-space-grotesk text-base md:text-lg leading-relaxed text-[#191A23]/65">
                  {comanSectionDescription}
                </p>
              ) : null}
            </Reveal>
          </div>
        </div>

        <ol className="lg:col-span-7">
          {data?.map((item, index) => (
            <li key={index} className="border-t border-[#191A23]/10 last:border-b">
              <Reveal className="grid grid-cols-[3.5rem_1fr] md:grid-cols-[6rem_1fr] gap-5 md:gap-8 py-8 md:py-10">
                <span
                  className="home-step-num-light font-space-grotesk font-bold tracking-[-0.05em] leading-none tabular-nums text-4xl md:text-6xl text-[#191A23]/15"
                  aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  {item?.title ? (
                    <h3 className="font-space-grotesk text-xl md:text-2xl font-semibold tracking-[-0.02em] text-[#191A23]">
                      {item.title}
                    </h3>
                  ) : null}
                  <p
                    className={
                      item?.title
                        ? "mt-3 font-space-grotesk text-[15px] md:text-base leading-relaxed text-[#191A23]/60"
                        : "font-space-grotesk text-base md:text-lg leading-relaxed text-[#191A23]/80"
                    }
                    dangerouslySetInnerHTML={{ __html: item?.description }}
                  />
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default HowWeWork;
