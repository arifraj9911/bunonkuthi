import React from "react";
import Image from "next/image";
import bridalBannerImg from "@/assets/images/bridal_banner.jpg";

export default function BridalBanner() {
  return (
    <section className="py-12 md:py-20 bg-gradient-to-b from-tertiary to-white border-b border-outline-variant/20">
      <div className="container mx-auto px-4 md:px-8">
        <div className="relative rounded-xl overflow-hidden bg-primary flex flex-col md:flex-row min-h-[460px] md:min-h-[500px] shadow-md">
          {/* Text Content Block */}
          <div className="w-full md:w-[45%] p-8 sm:p-12 md:p-16 flex flex-col justify-center order-2 md:order-1 z-10">
            <span className="font-sans text-[10px] md:text-[11px] uppercase tracking-[0.2em] mb-3 md:mb-4 text-secondary font-medium">
              New Arrival
            </span>

            <h2 className="font-serif text-[32px] sm:text-[38px] md:text-[44px] text-tertiary font-medium mb-5 md:mb-6 leading-[1.15] tracking-wide">
              The Bridal Edit 2024
            </h2>

            <p className="font-sans text-[13px] md:text-[14px] text-tertiary/80 mb-8 md:mb-10 max-w-sm leading-relaxed">
              Embrace the grandeur of your special day with our exclusively
              crafted bridal collection, featuring intricate zari work and regal
              silks.
            </p>

            <a
              className="bg-tertiary text-neutral self-start px-7 py-2.5 md:px-8 md:py-3 rounded-md font-sans font-semibold text-[12px] md:text-[13px] tracking-wider uppercase hover:bg-secondary hover:text-white border border-transparent hover:border-tertiary/20 transition-all duration-300 shadow-sm active:scale-98"
              href="#"
            >
              Shop The Edit
            </a>
          </div>

          {/* Visual Display Block */}
          <div className="w-full md:w-[55%] h-[350px] sm:h-[420px] md:h-full relative md:absolute md:right-0 md:top-0 order-1 md:order-2 bg-[#442E1D]">
            <Image
              alt="The Bridal Edit 2024 Collection"
              className="w-full h-full object-cover object-top transform transition-transform duration-[2000ms] ease-out hover:scale-[1.02]"
              src={bridalBannerImg}
              fill
              sizes="(max-width: 768px) 100vw, 55vw"
              placeholder="blur"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}