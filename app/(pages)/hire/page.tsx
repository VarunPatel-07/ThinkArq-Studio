import Footer from "@/app/Components/Footer";
import Navbar from "@/app/Components/Navbar/Navbar";
import OurServices from "@/app/Components/OurServices";
import PageHeader from "@/app/Components/Common/PageHeader";
import ThinkArqContactForm from "@/app/Components/ThinkArqContactForm";
import { HirePageArray } from "@/app/Constant/HirePagesArray";
import { Metadata } from "next";
import { Suspense } from "react";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

export const metadata: Metadata = {
  title: "Hire Expert Developers & Designers | Think Arq",
  description:
    "Hire expert developers, designers, and digital specialists from Think Arq to build scalable, high-performance web and mobile solutions.",
  openGraph: {
    title: "Hire Expert Developers & Designers | Think Arq",
    description:
      "Hire expert developers, designers, and digital specialists from Think Arq to build scalable, high-performance web and mobile solutions.",
    url: `https://thinkarq.com/hire`,
    images: "/meta-images/think-arq.jpg",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hire Expert Developers & Designers | Think Arq",
    description:
      "Hire expert developers, designers, and digital specialists from Think Arq to build scalable, high-performance web and mobile solutions.",
    images: "/meta-images/think-arq.jpg",
  },
  alternates: {
    canonical: `${BASE_URL}/hire`,
  },
};
function page() {
  return (
    <div className="w-full h-full overflow-x-clip">
      <Navbar />
      <main className="pt-[88px]">
        <PageHeader
          crumbs={[{ label: "Hire" }]}
          title={
            <>
              Hire talent that <span className="text-[#B9FF66]">ships.</span>
            </>
          }
          description="Hire expert developers, designers, and digital specialists from Think Arq to build scalable, high-performance web and mobile solutions."
        />
        <div className="home-wrap pt-16 md:pt-24">
          <OurServices hideHeader ServicesData={HirePageArray} />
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
