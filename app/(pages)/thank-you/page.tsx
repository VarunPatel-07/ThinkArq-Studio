import Footer from "@/app/Components/Footer";
import Navbar from "@/app/Components/Navbar/Navbar";
import ThankYouPageHelper from "@/app/Components/ThankYouPageHelper";
import { Suspense } from "react";

function page() {
  return (
    <div className="w-full h-full overflow-x-clip">
      <Navbar />

      <main className="pt-[88px]">
        <Suspense fallback={null}>
          <ThankYouPageHelper />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default page;
