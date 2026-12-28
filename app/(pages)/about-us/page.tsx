import CommanHeroSection from "@/app/Components/Common/CommanHeroSection";
import Footer from "@/app/Components/Footer";
import Navbar from "@/app/Components/Navbar/Navbar";
import OurCoreValue from "@/app/Components/OurCoreValue";
import OurImpact from "@/app/Components/OurImpact";
import HomeTeam from "@/app/Components/Home/HomeTeam";
import { Metadata } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

export const metadata: Metadata = {
  title: "About Think Arq | AI & Software Development Company in USA & Europe",
  description:
    "Learn about Think Arq — a technology company delivering AI/ML development, custom software, data engineering, UI/UX design, and digital marketing services across the USA & Europe. Meet our team and discover our vision.",
  alternates: {
    canonical: `${BASE_URL}/about-us`,
  },
  openGraph: {
    title: "About Think Arq | AI & Software Development Company in USA & Europe",
    description:
      "Think Arq is a technology company delivering AI/ML development, custom software, data engineering, and digital marketing services across the USA & Europe.",
    url: `${BASE_URL}/about-us`,
    siteName: "Think Arq",
    images: [
      {
        url: "/meta-images/think-arq.jpg",
        width: 1200,
        height: 630,
        alt: "About Think Arq — AI & Software Development Company",
      },
    ],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Think Arq | AI & Software Development Company",
    description:
      "Think Arq delivers AI/ML development, custom software, data engineering, and digital marketing for businesses in the USA & Europe.",
    images: ["/meta-images/think-arq.jpg"],
  },
};

function page() {
  return (
    <div className="w-full h-full overflow-x-clip">
      <Navbar />
      <main className="pt-[88px]">
        <CommanHeroSection
          heroImage="/Lottie/together-for-success.lottie"
          title="At Think Arq, we architect ideas into reality."
          descriptions="Whether it’s a sleek web app, a smart AI solution, or a bold marketing campaign — we design, develop, and deliver digital products that leave an impression. We think ahead, code with precision, and market with purpose."
        />
        <div className="pt-20 md:pt-28 lg:pt-36">
          <OurImpact />
        </div>
        <div className="pt-20 md:pt-28 lg:pt-36">
          <OurCoreValue />
        </div>
        <HomeTeam />
      </main>
      <Footer />
    </div>
  );
}

export default page;
