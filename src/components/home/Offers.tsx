"use client";

import React, { useState, useCallback } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import Carousel from "@/components/ui/Carousel";
import ProductCard from "@/components/ui/ProductCard";

// Import the Embla API type directly from the core embla-carousel package
import { UseEmblaCarouselType } from "embla-carousel-react";

import o1 from "@/assets/images/offer_jamdani.jpg";
import o2 from "@/assets/images/offer_silk.jpg";
import o3 from "@/assets/images/offer_cotton.jpg";
import o4 from "@/assets/images/offer_silk.jpg";
import o5 from "@/assets/images/offer_jamdani.jpg";

type EmblaApiType = UseEmblaCarouselType[1];

export const offersData = [
  {
    tag: "Limited Time",
    category: "Jamdani",
    title: "Midnight Blue Zari",
    price: "BDT 12,500",
    oldPrice: "BDT 15,000",
    image: o1,
    link: "#",
  },
  {
    tag: "-20% OFF",
    category: "Pure Silk",
    title: "Crimson Bridal Silk",
    price: "BDT 28,000",
    oldPrice: "BDT 35,000",
    image: o2,
    link: "#",
  },
  {
    tag: "Special Deal",
    category: "Cotton",
    title: "Pastel Summer Weave",
    price: "BDT 4,500",
    oldPrice: "BDT 5,500",
    image: o3,
    link: "#",
  },
  {
    tag: "Limited Time",
    category: "Muslin",
    title: "Ivory Whisper Dhakai",
    price: "BDT 32,000",
    oldPrice: "BDT 38,500",
    image: o4,
    link: "#",
  },
  {
    tag: "-15% OFF",
    category: "Katan",
    title: "Maroon Heritage Katan",
    price: "BDT 18,500",
    oldPrice: "BDT 22,000",
    image: o5,
    link: "#",
  },
];

export default function Offers() {
  const [emblaApi, setEmblaApi] = useState<EmblaApiType | null>(null);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <section className="py-12 md:py-24 bg-gradient-to-b from-tertiary to-white border-b border-outline-variant/20">
      <div className="container mx-auto px-4 md:px-8">
        {/* Section Title & Navigation Header Block */}
        <div className="flex flex-col items-center text-center mb-4 md:mb-10  pb-6 relative">
          <h2 className="font-serif text-[28px] md:text-[36px] font-bold text-neutral tracking-wide">
            Exclusive Offers
          </h2>
          <p className="font-sans text-[13px] md:text-[15px] text-neutral/70 mt-1.5 max-w-md">
            Special prices on selected heritage pieces.
          </p>

          {/* Slider Navigation Arrow Buttons (Desktop right-aligned, mobile centered) */}
          <div className="flex items-center gap-2 md:absolute md:right-0 md:bottom-6 mt-4 md:mt-0 pb-1">
            <button
              onClick={scrollPrev}
              className="w-9 h-9 rounded-md border border-neutral/20 flex items-center justify-center text-neutral hover:bg-neutral hover:text-white transition-all active:scale-95 shadow-sm cursor-pointer"
              aria-label="Previous Slide"
            >
              <FiChevronLeft size={18} />
            </button>
            <button
              onClick={scrollNext}
              className="w-9 h-9 rounded-md border border-neutral/20 flex items-center justify-center text-neutral hover:bg-neutral hover:text-white transition-all active:scale-95 shadow-sm cursor-pointer"
              aria-label="Next Slide"
            >
              <FiChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Dynamic Carousel Slide Injection */}
        <Carousel setEmblaApi={setEmblaApi}>
          {offersData.map((offer, idx) => (
            <ProductCard key={idx} product={offer} />
          ))}
        </Carousel>
      </div>
    </section>
  );
}
