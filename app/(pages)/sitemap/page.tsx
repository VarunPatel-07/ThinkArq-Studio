import Footer from "@/app/Components/Footer";
import Navbar from "@/app/Components/Navbar/Navbar";
import { SitemapItem } from "@/app/Components/SitemapItem";
import PageHeader from "@/app/Components/Common/PageHeader";
import { HirePageArray } from "@/app/Constant/HirePagesArray";
import { AiMlServicesDataArray } from "@/app/Constant/Services/Ai-Ml-Services";
import { DataEngineeringServiceArray } from "@/app/Constant/Services/DataEngineeringService";
import { DigitalMarketingServices } from "@/app/Constant/Services/DigitalMarketingServices";
import { Metadata } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

export const metadata: Metadata = {
  title: "Sitemap | Think Arq — Explore All Services & Solutions",
  description:
    "Explore Think Arq's complete sitemap including AI development, data engineering, digital marketing, software development services, and hiring solutions.",
  alternates: {
    canonical: "https://www.thinkarq.com/sitemap",
  },
  openGraph: {
    title: "Sitemap | Think Arq — Explore All Services & Solutions",
    description:
      "Explore Think Arq's complete sitemap including AI development, data engineering, digital marketing services, and hiring solutions.",
    url: "https://www.thinkarq.com/sitemap",
    siteName: "Think Arq",
    images: [
      {
        url: "/meta-images/think-arq.jpg",
        width: 1200,
        height: 630,
        alt: "Think Arq Sitemap",
      },
    ],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sitemap | Think Arq — Explore All Services & Solutions",
    description:
      "Explore Think Arq's complete sitemap including AI development, data engineering, and digital marketing services.",
    images: ["/meta-images/think-arq.jpg"],
  },
};

const GROUPS = [
  { title: "AI & Machine Learning", items: AiMlServicesDataArray },
  { title: "Data & Analytics", items: DataEngineeringServiceArray },
  { title: "Design & Marketing", items: DigitalMarketingServices },
  { title: "Hire", items: HirePageArray },
];

const PAGES = [
  { text: "Home", href: "/" },
  { text: "About", href: "/about-us" },
  { text: "Services", href: "/services" },
  { text: "Hire", href: "/hire" },
  { text: "Contact", href: "/contact" },
  { text: "Privacy Policy", href: "/privacy-policy" },
];

export default function SitemapPage() {
  return (
    <div className="w-full h-full overflow-x-clip">
      <Navbar />
      <main className="pt-[88px]">
        <PageHeader
          crumbs={[{ label: "Sitemap" }]}
          title="Sitemap"
          description="Every page on Think Arq in one place — services, hiring options and company pages."
        />
        <div className="home-wrap pt-16 md:pt-24 flex flex-col">
          {[{ title: "Pages", items: PAGES }, ...GROUPS].map((group) => (
            <section
              key={group.title}
              className="grid lg:grid-cols-12 gap-6 lg:gap-12 border-t border-[#191A23]/10 py-10 md:py-14 last:border-b">
              <div className="lg:col-span-4">
                <h2 className="font-space-grotesk text-2xl md:text-3xl font-bold tracking-[-0.03em] text-[#191A23]">
                  {group.title}
                </h2>
                <p className="mt-2 font-space-grotesk text-sm tabular-nums text-[#191A23]/45">
                  {group.items.length} {group.items.length === 1 ? "page" : "pages"}
                </p>
              </div>
              <ul className="lg:col-span-8 grid sm:grid-cols-2 gap-2">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <SitemapItem label={item.text} href={item.href} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
