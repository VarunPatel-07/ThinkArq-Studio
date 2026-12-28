import { OurCoreValueArray } from "../Constant/AboutUsConstant";
import { cx } from "../Helper/ui";
import CommanSectionHeader from "./Common/CommanSectionHeader";
import Reveal from "./Home/Reveal";

// Diagonal rhythm across the 2×2 grid.
const THEMES = [
  { card: "bg-[#0E0F15] text-white", num: "text-[#B9FF66]", body: "text-white/60" },
  { card: "bg-[#F3F3F3] text-[#191A23]", num: "text-[#191A23]/35", body: "text-[#191A23]/65" },
  { card: "bg-[#F3F3F3] text-[#191A23]", num: "text-[#191A23]/35", body: "text-[#191A23]/65" },
  { card: "bg-[#B9FF66] text-[#191A23]", num: "text-[#191A23]/50", body: "text-[#191A23]/70" },
];

function OurCoreValue() {
  return (
    <section className="home-wrap">
      <CommanSectionHeader
        title="What we stand for"
        description="At Think Arq, we provide a complete suite of digital solutions designed to help businesses grow, innovate, and succeed online — and these are the values behind every one of them."
      />
      <ul className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
        {OurCoreValueArray?.map((item, i) => {
          const t = THEMES[i % THEMES.length];
          return (
            <li key={item?.id}>
              <Reveal
                delay={[0, 80][i % 2]}
                className={cx("h-full rounded-[28px] md:rounded-[36px] p-7 md:p-10 flex flex-col gap-10", t.card)}>
                <span className={cx("font-space-grotesk text-sm font-semibold tabular-nums", t.num)}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-space-grotesk text-3xl md:text-4xl font-bold tracking-[-0.03em]">{item?.title}</h3>
                  <p className={cx("mt-4 font-space-grotesk text-base leading-relaxed", t.body)}>{item?.description}</p>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default OurCoreValue;
