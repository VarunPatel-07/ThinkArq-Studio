import Navbar from "@/app/Components/Navbar/Navbar";
import { Metadata } from "next";
import dynamic from "next/dynamic";
import { Suspense } from "react";

import HomeHero from "./Components/Home/HomeHero";
import HomeDisciplines from "./Components/Home/HomeDisciplines";
import HomeStatement from "./Components/Home/HomeStatement";
import HomeProcess from "./Components/Home/HomeProcess";
import HomeTeam from "./Components/Home/HomeTeam";
import "./css/home.css";

// Lazy load the heavy, below-fold pieces
const ThinkArqContactForm = dynamic(() => import("./Components/ThinkArqContactForm"));
const Footer = dynamic(() => import("./Components/Footer"));

export const metadata: Metadata = {
  title: "Think Arq | AI Development, Data Engineering & Digital Marketing | USA & Europe",
  description:
    "Think Arq delivers AI/ML development, custom software, data engineering, UI/UX design, and growth-focused digital marketing for businesses in the USA & Europe. Think. Build. Disrupt.",
  alternates: {
    canonical: "https://www.thinkarq.com/",
  },
  openGraph: {
    title: "Think Arq | AI Development, Data Engineering & Digital Marketing | USA & Europe",
    description:
      "Think Arq delivers AI/ML development, custom software, data engineering, UI/UX design, and digital marketing for businesses in the USA & Europe.",
    url: "https://www.thinkarq.com/",
    siteName: "Think Arq",
    images: [
      {
        url: "/meta-images/think-arq.jpg",
        width: 1200,
        height: 630,
        alt: "Think Arq — AI Development, Data Engineering & Digital Marketing",
      },
    ],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Think Arq | AI Development, Data Engineering & Digital Marketing",
    description:
      "Think Arq delivers AI/ML development, custom software, data engineering, and digital marketing for businesses in the USA & Europe.",
    images: ["/meta-images/think-arq.jpg"],
  },
};

export default function Home() {
  return (
    <div className="home w-full overflow-x-clip">
      <Navbar />
      <main className="pt-[90px]">
        <HomeHero />
        <HomeDisciplines />
        <HomeProcess />
        <HomeStatement />
        <HomeTeam />
        <div className="think-arq-container">
          <Suspense>
            <ThinkArqContactForm />
          </Suspense>
        </div>
      </main>
      <div className="w-full">
        <Footer />
      </div>
    </div>
  );
}
