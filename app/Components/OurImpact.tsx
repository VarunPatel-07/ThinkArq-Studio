import { OurImpactInNumber } from "../Constant/AboutUsConstant";
import CommanSectionHeader from "./Common/CommanSectionHeader";
import Reveal from "./Home/Reveal";

function OurImpact() {
  return (
    <section className="home-wrap">
      <CommanSectionHeader
        title="Our impact in numbers"
        description="At Think Arq, we don’t just market brands, we build digital excellence. Our services span across UI/UX design, web and software development, AI-driven solutions, and digital marketing. All crafted to help businesses innovate, scale, and succeed in the digital era."
      />
      <dl className="mt-12 md:mt-16 grid grid-cols-2 lg:grid-cols-4 border-t border-[#191A23]/10">
        {OurImpactInNumber?.map((data, i) => (
          <Reveal
            key={data?.label}
            delay={[0, 60, 110, 150][i] ?? 150}
            className="border-b border-[#191A23]/10 lg:border-b-0 odd:border-r lg:border-r lg:last:border-r-0 border-[#191A23]/10 py-8 md:py-10 pr-4 pl-0 even:pl-5 lg:pl-6 lg:first:pl-0">
            <dt className="font-space-grotesk text-sm md:text-base text-[#191A23]/55">{data?.description}</dt>
            <dd className="mt-3 font-space-grotesk font-bold tracking-[-0.05em] leading-none tabular-nums text-[clamp(3rem,7vw,5.5rem)] text-[#191A23]">
              {data?.value}
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}

export default OurImpact;
