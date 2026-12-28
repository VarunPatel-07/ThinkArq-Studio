import { WhyChooseUsSectionInterface } from "../interface/interface";
import Reveal from "./Home/Reveal";

const body = "font-space-grotesk text-base lg:text-lg leading-relaxed text-white/60 [&_strong]:text-white [&_b]:text-white";

function WhyChooseUs({ props }: { props: WhyChooseUsSectionInterface }) {
  const { title, subtitle, description, points, closingStatement, layout = "paragraph" } = props;
  const paragraphs = Array.isArray(description) ? description : description ? [description] : [];

  return (
    <section className="relative isolate overflow-hidden rounded-[28px] md:rounded-[40px] bg-[#0E0F15] text-white">
      <div className="home-hero-grid absolute inset-0 -z-10" aria-hidden="true" />
      <div
        className="absolute -z-10 -bottom-40 -right-40 w-[520px] h-[520px] rounded-full bg-[#B9FF66]/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="px-6 py-16 sm:px-10 md:px-14 md:py-20 lg:px-16 lg:py-24">
        <Reveal className="max-w-4xl">
          <h2 className="font-space-grotesk font-bold tracking-[-0.04em] leading-[0.98] text-balance text-[clamp(2.1rem,4.5vw,3.75rem)]">
            {title}
          </h2>
          {subtitle ? (
            <p className="mt-5 font-space-grotesk text-lg md:text-xl font-medium text-[#B9FF66]">{subtitle}</p>
          ) : null}
        </Reveal>

        {layout === "paragraph" ? (
          <Reveal className="mt-10 grid gap-5 max-w-3xl" delay={100}>
            {paragraphs.map((paragraph, index) => (
              <p key={index} className={body} dangerouslySetInnerHTML={{ __html: paragraph }} />
            ))}
          </Reveal>
        ) : (
          <>
            {paragraphs[0] ? (
              <Reveal className="mt-8 max-w-3xl" delay={100}>
                <p className={body}>{paragraphs[0]}</p>
              </Reveal>
            ) : null}
            <ul className="mt-12 grid md:grid-cols-2 gap-3 md:gap-4">
              {points?.map((point, index) => (
                <li key={index}>
                  <Reveal
                    delay={[0, 70][index % 2]}
                    className="h-full rounded-[22px] border border-white/10 bg-white/[0.03] p-6 lg:p-7">
                    <span className="font-space-grotesk text-sm font-semibold tabular-nums text-[#B9FF66]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {point.title.length > 0 ? (
                      <h3 className="mt-4 font-space-grotesk text-lg lg:text-xl font-semibold tracking-[-0.02em]">
                        {point.title}
                      </h3>
                    ) : null}
                    {point.description.length > 0 ? (
                      <p className="mt-2 font-space-grotesk text-sm lg:text-base leading-relaxed text-white/55">
                        {point.description}
                      </p>
                    ) : null}
                  </Reveal>
                </li>
              ))}
            </ul>
          </>
        )}

        {closingStatement ? (
          <Reveal className="mt-12 border-t border-white/10 pt-8 max-w-3xl">
            <p
              className="font-space-grotesk text-lg md:text-xl font-medium leading-relaxed text-white"
              dangerouslySetInnerHTML={{ __html: closingStatement }}
            />
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}

export default WhyChooseUs;
