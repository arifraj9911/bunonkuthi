"use client";

import React, { useState, useCallback } from "react";
import { FiChevronLeft, FiChevronRight, FiStar } from "react-icons/fi";
import Carousel from "@/components/ui/Carousel";
import { UseEmblaCarouselType } from "embla-carousel-react";

type EmblaApiType = UseEmblaCarouselType[1];

export const testimonials = [
  {
    text: `"The Jamdani I purchased is an absolute masterpiece. The craftsmanship is evident in every weave, and it feels incredibly luxurious to drape."`,
    initials: "SR",
    name: "Sadia Rahman",
    location: "Dhaka, BD",
    rating: 5,
    bgColor: "bg-primary",
    textColor: "text-white",
  },
  {
    text: `"Wore the pure silk saree for my anniversary and received endless compliments. The rich color and perfect fall make it my favorite piece."`,
    initials: "FA",
    name: "Farah Ahmed",
    location: "London, UK",
    rating: 5,
    bgColor: "bg-secondary",
    textColor: "text-white",
  },
  {
    text: `"Excellent customer service and prompt delivery. The cotton saree is so breathable and perfect for daily wear while maintaining elegance."`,
    initials: "NH",
    name: "Nusrat Haque",
    location: "Sylhet, BD",
    rating: 5,
    bgColor: "bg-neutral",
    textColor: "text-white",
  },
  {
    text: `"The Muslin saree is weightless and incredibly beautiful. Bunonkuthi has managed to preserve the true heritage of Bengal weaving."`,
    initials: "TM",
    name: "Tanjina Mazumder",
    location: "Chittagong, BD",
    rating: 5,
    bgColor: "bg-primary",
    textColor: "text-white",
  },
  {
    text: `"Exceptional quality. The color matching and intricate zari borders look even better in person. Will absolutely buy again."`,
    initials: "RK",
    name: "Rania Khan",
    location: "New York, USA",
    rating: 5,
    bgColor: "bg-secondary",
    textColor: "text-white",
  },
];

export default function Testimonials() {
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
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-4 md:mb-12  pb-6 relative">
          <div className="flex flex-col items-center">
            <span className="font-sans text-[11px] text-neutral/60 uppercase tracking-[0.2em] mb-2 block font-medium">
              Testimonials
            </span>
            <h2 className="font-serif text-[28px] md:text-[36px] font-bold text-neutral tracking-wide">
              Voices of Elegance
            </h2>
          </div>

          <div className="flex items-center gap-2 md:absolute md:right-0 md:bottom-6 mt-4 md:mt-0 pb-1">
            <button
              onClick={scrollPrev}
              className="w-9 h-9 rounded-md border border-neutral/20 flex items-center justify-center text-neutral hover:bg-neutral hover:text-white transition-all active:scale-95 shadow-sm cursor-pointer"
              aria-label="Previous Testimonial"
            >
              <FiChevronLeft size={18} />
            </button>
            <button
              onClick={scrollNext}
              className="w-9 h-9 rounded-md border border-neutral/20 flex items-center justify-center text-neutral hover:bg-neutral hover:text-white transition-all active:scale-95 shadow-sm cursor-pointer"
              aria-label="Next Testimonial"
            >
              <FiChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <Carousel setEmblaApi={setEmblaApi}>
          {testimonials.map((test, idx) => (
            <div
              key={idx}
              className="flex-[0_0_85vw] md:flex-[0_0_460px] min-w-0 pl-0"
            >
              <div className="bg-white p-8 rounded-lg border border-outline-variant/10 flex flex-col justify-between h-full min-h-[280px] shadow-sm">
                <div>
                  {/* Star Rating Row */}
                  <div className="flex items-center gap-0.5 text-secondary mb-4">
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <FiStar
                        key={starIdx}
                        size={16}
                        className="fill-current"
                      />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="font-sans text-[14px] md:text-[15px] leading-relaxed text-neutral/80 italic mb-6 break-words">
                    {test.text}
                  </p>
                </div>

                {/* User Info Row */}
                <div className="flex items-center gap-3 mt-auto">
                  <div
                    className={`w-10 h-10 rounded-lg ${test.bgColor} ${test.textColor} flex items-center justify-center font-sans font-bold text-[13px] tracking-wide shadow-sm shrink-0`}
                  >
                    {test.initials}
                  </div>
                  <div>
                    <h4 className="font-serif text-[15px] font-semibold text-neutral">
                      {test.name}
                    </h4>
                    <p className="font-sans text-[12px] text-neutral/60">
                      {test.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
