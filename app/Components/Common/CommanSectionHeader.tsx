import { cx } from "@/app/Helper/ui";
import Reveal from "../Home/Reveal";

function CommanSectionHeader({
  title,
  description,
  tone = "light",
}: {
  title: string;
  description: string;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-end">
      <Reveal className="lg:col-span-7">
        <h2
          className={cx(
            "font-space-grotesk font-bold tracking-[-0.04em] leading-[0.98] text-balance text-[clamp(2.25rem,5vw,4.25rem)]",
            dark ? "text-white" : "text-[#191A23]"
          )}>
          {title}
        </h2>
      </Reveal>
      {description ? (
        <Reveal className="lg:col-span-5" delay={100}>
          <p
            className={cx(
              "font-space-grotesk text-base md:text-lg leading-relaxed",
              dark ? "text-white/60" : "text-[#191A23]/65"
            )}>
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}

export default CommanSectionHeader;
