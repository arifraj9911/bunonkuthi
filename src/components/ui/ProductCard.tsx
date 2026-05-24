import React from "react";
import Image, { StaticImageData } from "next/image";
import { FiArrowRight } from "react-icons/fi";

interface ProductProps {
  product: {
    tag?: string;
    category: string;
    title: string;
    price: string;
    oldPrice?: string;
    // Accept a plain URL string or a Next.js static import
    image: string | StaticImageData;
    link?: string;
  };
}

export default function ProductCard({ product }: ProductProps) {
  const { tag, category, title, price, oldPrice, image, link } = product;

  const getTagBgColor = (tagName: string) => {
    if (tagName?.toLowerCase().includes("off")) return "bg-[#A71D1D]";
    if (tagName?.toLowerCase().includes("deal")) return "bg-[#65532F]";
    return "bg-[#A71D1D]";
  };

  return (
    <div className="bg-[#FBF9F4] rounded-md overflow-hidden flex flex-col group border border-[#2E1A0F]/[0.08] hover:border-primary/30 shadow-[0_2px_8px_rgba(0,0,0,0.015)] hover:shadow-md transition-all duration-300 w-full">
      {/* ── Image ── */}
      <div
        className="relative w-full overflow-hidden bg-[#EFECE3]"
        style={{ aspectRatio: "1 / 1.15" }}
      >
        {tag && (
          <span
            className={`absolute top-2.5 left-2.5 z-10 text-white font-sans text-[9px] sm:text-[10px] tracking-wide font-medium px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-sm shadow-sm ${getTagBgColor(tag)}`}
          >
            {tag}
          </span>
        )}
        <Image
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          src={image}
          fill
          sizes="(max-width: 480px) 50vw, (max-width: 768px) 45vw, (max-width: 1024px) 33vw, 25vw"
          priority
        />
      </div>

      {/* ── Meta ── */}
      <div className="pt-3 pb-3 px-3 sm:pt-4 sm:pb-4 sm:px-4 flex flex-col flex-grow">
        {/* Category */}
        <span className="font-sans text-[10px] sm:text-[11px] text-[#2E1A0F]/70 uppercase tracking-[0.12em] sm:tracking-[0.15em] mb-1 font-medium truncate">
          {category}
        </span>

        {/* Title */}
        <h3 className="font-serif text-[14px] sm:text-[16px] md:text-[18px] text-[#2E1A0F] font-medium tracking-wide mb-2 sm:mb-3 line-clamp-2 leading-snug">
          {title}
        </h3>

        {/* ── Price + CTA ── */}
        <div className="mt-auto flex items-end justify-between gap-1.5 pt-2 min-w-0">
          {/* Price block */}
          <div className="flex flex-col gap-0.5 min-w-0 shrink-0">
            <span className="font-sans font-semibold text-[#2E1A0F] text-[13px] sm:text-[15px] md:text-[16px] leading-none">
              {price}
            </span>
            {oldPrice && (
              <span className="font-sans text-[#2E1A0F]/50 text-[10px] sm:text-[12px] line-through leading-none">
                {oldPrice}
              </span>
            )}
          </div>

          {/* Add to Cart — Fixed opening anchor tag */}
          <a
            href={link || "#"}
            aria-label={`Add ${title} to cart`}
            className="flex items-center gap-1 sm:gap-1.5 font-sans font-semibold text-[#2E1A0F] group/btn hover:opacity-70 transition-opacity pb-0.5 shrink-0"
          >
            {/* Text hidden below sm, visible sm+ */}
            <span className="hidden sm:inline text-[10px] sm:text-[11px] uppercase tracking-[0.13em] whitespace-nowrap">
              Add to Cart
            </span>

            {/* Icon always visible */}
            <FiArrowRight
              size={15}
              className="transition-transform duration-200 group-hover/btn:translate-x-0.5"
            />
          </a>
        </div>
      </div>
    </div>
  );
}
