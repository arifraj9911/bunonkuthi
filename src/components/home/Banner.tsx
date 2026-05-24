import React from "react";
import Image from "next/image";
import { siteData } from "@/data";

export default function Banner() {
  return (
    <section className="relative bg-[#FBF9F4] overflow-hidden w-full border-b border-[#2E1A0F]/10 h-auto md:h-[550px] lg:h-[600px] flex flex-col md:flex-row md:items-center">
      {/* ── Image Panel ──
          mobile  : full-width block, 300 px tall, stacks above content
          md+     : absolute, fills right 50-55 % of the section edge-to-edge   */}
      <div className="relative w-full h-[350px] md:absolute md:right-0 md:top-0 md:bottom-0 md:h-full md:w-[50%] lg:w-[55%] bg-[#EFECE3] overflow-hidden z-[1]">
        <Image
          alt="Hero Saree Showcase"
          className="w-full h-full object-cover object-center md:object-top"
          src={siteData.hero}
          placeholder="blur"
          priority
          fill
          sizes="(max-width: 768px) 100vw, 55vw"
        />

        {/* Left-edge gradient — blends image into cream bg on md+ */}
        <div className="absolute inset-y-0 left-0 w-32 md:w-48 bg-gradient-to-r from-[#FBF9F4] via-[#FBF9F4]/80 to-transparent hidden md:block pointer-events-none" />

        {/* Bottom fade on mobile so the seam isn't harsh */}
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[#FBF9F4] to-transparent md:hidden pointer-events-none" />
      </div>

      {/* ── Content Panel ──
          Mirrors the original: container-centred wrapper, left column takes ~45 %
          md+ sits in front of the image via z-[2]                               */}
      <div className="container mx-auto px-4 md:px-8 w-full h-full flex flex-col md:flex-row items-center relative z-[2]">
        <div className="w-full md:w-[45%] flex flex-col justify-center text-left py-12 md:py-0">
          <span className="font-sans text-[11px] md:text-[12px] text-[#23120b]/60 uppercase tracking-[0.25em] mb-4 font-semibold block">
            The Heritage Collection
          </span>

          <h1 className="font-serif text-[42px] md:text-[54px] lg:text-[64px] text-[#23120b] mb-6 leading-[1.1] tracking-wide font-normal">
            Timeless Elegance <br />
            <span className="italic">of Bengal</span>
          </h1>

          <p className="font-sans text-[14px] md:text-[15px] text-[#23120b]/80 mb-8 max-w-[420px] leading-relaxed">
            Discover the finest handcrafted silk and muslin sarees, woven with
            tradition and designed for the modern muse.
          </p>

          <div className="flex flex-wrap gap-3.5">
            <a
              href="#"
              className="bg-primary hover:opacity-90 text-white px-6 py-3 md:px-8 md:py-3.5 rounded-lg font-sans font-semibold text-[13px] tracking-wide transition-all shadow-sm flex items-center justify-center cursor-pointer"
            >
              Explore Collection
            </a>

            <a
              href="#"
              className="border border-[#23120b]/40 text-[#23120b] px-6 py-3 md:px-8 md:py-3.5 rounded-lg font-sans font-semibold text-[13px] tracking-wide hover:bg-[#23120b]/5 transition-all flex items-center justify-center cursor-pointer"
            >
              Our Story
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
