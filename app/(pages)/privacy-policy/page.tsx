import Footer from "@/app/Components/Footer";
import Navbar from "@/app/Components/Navbar/Navbar";
import ThinkArqContactForm from "@/app/Components/ThinkArqContactForm";
import { OwnerInformation, PrivacyPolicyData } from "@/app/Constant/PrivacyPolicy";
import { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/app/Components/Common/PageHeader";
import { Suspense } from "react";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

export const metadata: Metadata = {
  title: "Privacy Policy | Think Arq - Think Build Disrupt",
  description:
    "At Think Arq, we prioritize the privacy and security of our clients, partners, and website visitors. This Privacy Policy outlines how we collect, use, and protect your personal information in compliance with applicable data protection laws.",
  openGraph: {
    title: "Privacy Policy | Think Arq - Think Build Disrupt",
    description:
      "At Think Arq, we prioritize the privacy and security of our clients, partners, and website visitors. This Privacy Policy outlines how we collect, use, and protect your personal information in compliance with applicable data protection laws.",
    url: `https://thinkarq.com/privacy-policy`,
    images: "/meta-images/think-arq.jpg",
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Think Arq - Think Build Disrupt",
    description:
      "At Think Arq, we prioritize the privacy and security of our clients, partners, and website visitors. This Privacy Policy outlines how we collect, use, and protect your personal information in compliance with applicable data protection laws.",
    images: "/meta-images/think-arq.jpg",
  },
  alternates: {
    canonical: `${BASE_URL}/privacy-policy`,
  },
};
const ownerHref = (label: string, value: string) =>
  label === "Email"
    ? `mailto:${value}`
    : label === "Phone"
    ? `tel:${value}`
    : label === "Address"
    ? `https://www.google.com/maps/search/${encodeURIComponent(value)}`
    : value;

function page() {
  return (
    <div className="w-full h-full overflow-x-clip">
      <Navbar />
      <main className="pt-[88px]">
        <PageHeader
          crumbs={[{ label: "Privacy Policy" }]}
          title="Our privacy policy"
          description="We love our customers and their privacy is our topmost priority as it is most valuable."
        />

        <div className="home-wrap pt-16 md:pt-24">
          <div className="grid lg:grid-cols-12 gap-12">
            {/* Contents */}
            <aside className="hidden lg:block lg:col-span-4">
              <nav aria-label="On this page" className="sticky top-32">
                <p className="font-space-grotesk text-xs font-semibold uppercase tracking-[0.16em] text-[#191A23]/40">
                  On this page
                </p>
                <ol className="mt-5 flex flex-col gap-1 border-l border-[#191A23]/10">
                  {PrivacyPolicyData?.map((data, index) => (
                    <li key={data?.id}>
                      <a
                        href={`#policy-${data?.id}`}
                        className="-ml-px flex gap-3 border-l border-transparent py-1.5 pl-4 font-space-grotesk text-sm text-[#191A23]/55 transition-colors duration-150 hover:border-[#191A23] hover:text-[#191A23]">
                        <span className="tabular-nums text-[#191A23]/35">{String(index + 1).padStart(2, "0")}</span>
                        {data?.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>

            <article className="lg:col-span-8">
              <div className="rounded-[24px] bg-[#F3F3F3] p-6 md:p-8">
                <p className="font-space-grotesk text-sm text-[#191A23]/55">
                  Effective date <strong className="ml-2 font-semibold text-[#191A23]">25/10/2025</strong>
                </p>
                <p className="mt-4 font-space-grotesk text-base md:text-lg leading-relaxed text-[#191A23]/80">
                  At <strong>Think Arq</strong>, we prioritize the privacy and security of our clients, partners, and
                  website visitors. This Privacy Policy outlines how we collect, use, and protect your personal
                  information in compliance with applicable data protection laws.
                </p>
              </div>

              <div className="mt-6 flex flex-col">
                {PrivacyPolicyData?.map((data, index) => (
                  <section
                    key={data?.id}
                    id={`policy-${data?.id}`}
                    className="scroll-mt-32 grid md:grid-cols-[4rem_1fr] gap-3 md:gap-6 border-b border-[#191A23]/10 py-10">
                    <span className="font-space-grotesk text-2xl font-bold tabular-nums tracking-[-0.04em] text-[#191A23]/20">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h2 className="font-space-grotesk text-2xl md:text-3xl font-bold tracking-[-0.03em] text-[#191A23]">
                        {data?.title}
                      </h2>
                      <p className="mt-3 font-space-grotesk text-base md:text-lg leading-relaxed text-[#191A23]/70">
                        {data?.description}
                      </p>
                      {data?.bulletPoints?.length > 0 && (
                        <ul className="mt-5 flex flex-col gap-3">
                          {data?.bulletPoints?.map((item, _index) => (
                            <li
                              key={_index}
                              className="relative pl-6 font-space-grotesk text-base md:text-lg leading-relaxed text-[#191A23]/70 before:absolute before:left-0 before:top-[0.6em] before:h-2 before:w-2 before:rounded-full before:bg-[#B9FF66] before:ring-2 before:ring-[#191A23]/10 [&_strong]:text-[#191A23]"
                              dangerouslySetInnerHTML={{ __html: item }}
                            />
                          ))}
                        </ul>
                      )}
                    </div>
                  </section>
                ))}
              </div>

              <div className="mt-10 grid gap-3">
                {OwnerInformation?.map((data) =>
                  data?.value?.trim()?.length > 0 ? (
                    <div key={data?.id} className="flex flex-wrap items-baseline gap-3">
                      <p className="font-space-grotesk text-xs font-semibold uppercase tracking-[0.16em] text-[#191A23]/45">
                        {data?.label}
                      </p>
                      <Link
                        href={ownerHref(data?.label, data?.value)}
                        target={data?.label === "Email" || data?.label === "Phone" ? "_self" : "_blank"}
                        rel="noopener noreferrer"
                        className="font-space-grotesk text-base md:text-lg font-semibold text-[#191A23] border-b-2 border-[#B9FF66] transition-colors duration-150 hover:border-[#191A23]">
                        {data?.value}
                      </Link>
                    </div>
                  ) : null
                )}
              </div>
            </article>
          </div>
        </div>

        <div className="home-wrap pt-20 md:pt-28 lg:pt-32">
          <Suspense>
            <ThinkArqContactForm />
          </Suspense>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default page;
