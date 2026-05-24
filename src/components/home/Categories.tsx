import React from "react";
import Image from "next/image";
import { categories } from "@/data";

export default function Categories() {
  return (
    <section className="py-12 md:py-24 bg-gradient-to-b from-tertiary to-white border-b border-outline-variant/20">
      <div className="container mx-auto px-4 md:px-8">
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16 flex flex-col items-center">
          <h2 className="font-serif text-[28px] md:text-[36px] font-bold text-neutral mb-3 tracking-wide">
            Shop by Heritage
          </h2>
          <p className="font-sans text-[13px] md:text-[15px] text-neutral/70 max-w-xl leading-relaxed text-center">
            Explore our diverse collections of authentic, handwoven sarees from
            across Bengal.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {categories.map((cat, idx) => (
            <a
              key={idx}
              className="group relative block overflow-hidden rounded-md aspect-[4/5] shadow-sm bg-white"
              href={cat.link}
            >
              {/* Next.js Optimized Responsive Image Container */}
              <Image
                alt={cat.name}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                src={cat.image}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                placeholder="blur"
                priority={idx < 4} // Enhances LCP by prioritizing top fold row items
              />

              {/* Refined Bottom-Up Dark Gradient Overlay (Keeps top of image clean) */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent transition-opacity duration-300" />

              {/* Card Label Content */}
              <div className="absolute bottom-5 left-0 right-0 text-center text-white px-2 z-10">
                <h3 className="font-serif text-[18px] md:text-[22px] font-medium tracking-wide mb-1 drop-shadow-sm">
                  {cat.name}
                </h3>
                <span className="font-sans text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-medium text-white/90 group-hover:text-white group-hover:underline underline-offset-4 transition-all block">
                  Explore
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
