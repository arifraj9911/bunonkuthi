import React from "react";
import TopHeader from "@/components/shared/header/TopHeader";
import BottomHeader from "@/components/shared/header/BottomHeader";
import Footer from "@/components/shared/footer/Footer";
import FloatingActions from "@/components/shared/FloatingActions";

import Banner from "@/components/home/Banner";
import ValueProps from "@/components/home/ValueProps";
import Categories from "@/components/home/Categories";
import Offers from "@/components/home/Offers";
import CuratedProducts from "@/components/home/CuratedProducts";
import BridalBanner from "@/components/home/BridalBanner";
import Testimonials from "@/components/home/Testimonials";
import Newsletter from "@/components/home/Newsletter";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-on-background selection:bg-primary-container selection:text-on-primary-container font-body-md antialiased">
      {/* Utility Bar & Header */}
      <TopHeader />
      <BottomHeader />

      {/* Main Content */}
      <main className="flex-grow">
        <Banner />
        <ValueProps />
        <Categories />
        <Offers />
        <CuratedProducts />
        <BridalBanner />
        <Testimonials />
        <Newsletter />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Action Buttons (WhatsApp & Scroll To Top) */}
      <FloatingActions />
    </div>
  );
}
