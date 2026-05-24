import React from "react";
import ProductCard from "@/components/ui/ProductCard";

// Static Image Imports
import productIvory from "@/assets/images/product_ivory.jpg";
import productPurple from "@/assets/images/product_purple.jpg";
import productTeal from "@/assets/images/product_teal.jpg";
import productEarthy from "@/assets/images/product_earthy.jpg";

export const products = [
  {
    category: "Muslin",
    title: "Ivory Gold Threadwork",
    price: "BDT 18,500",
    image: productIvory,
    link: "#",
    isNew: false,
  },
  {
    category: "Pure Silk",
    title: "Royal Purple Heritage",
    price: "BDT 32,000",
    image: productPurple,
    link: "#",
    isNew: false,
  },
  {
    category: "Jamdani",
    title: "Teal Floral Weave",
    price: "BDT 14,000",
    image: productTeal,
    link: "#",
    isNew: true,
  },
  {
    category: "Cotton",
    title: "Earthy Handloom Classic",
    price: "BDT 5,200",
    image: productEarthy,
    link: "#",
    isNew: false,
  },
  {
    category: "Jamdani",
    title: "Midnight Onyx Dhakai",
    price: "BDT 16,500",
    image: productIvory,
    link: "#",
    isNew: true,
  },
  {
    category: "Muslin",
    title: "Scarlet Crimson Whisper",
    price: "BDT 24,000",
    image: productPurple,
    link: "#",
    isNew: false,
  },
  {
    category: "Pure Silk",
    title: "Golden Ochre Rajshahi",
    price: "BDT 21,500",
    image: productTeal,
    link: "#",
    isNew: false,
  },
  {
    category: "Katan",
    title: "Vintage Rose Zari Katan",
    price: "BDT 19,800",
    image: productEarthy,
    link: "#",
    isNew: false,
  },
];

export default function CuratedProducts() {
  return (
    <section className="py-12 md:py-24 bg-gradient-to-b from-tertiary to-white border-b border-outline-variant/20">
      <div className="container mx-auto px-4 md:px-8">
        {/* Header Block */}
        <div className="text-center mb-8 md:mb-16 flex flex-col items-center">
          <h2 className="font-serif text-[28px] md:text-[36px] font-bold text-neutral mb-3 tracking-wide">
            Curated For You
          </h2>
          <p className="font-sans text-[13px] md:text-[15px] text-neutral/70 max-w-xl leading-relaxed text-center">
            Handpicked selections from our newest arrivals and timeless
            classics.
          </p>
        </div>

        {/* 8-Product Grid View using unified ProductCard */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6 md:gap-y-12">
          {products.map((prod, idx) => (
            <ProductCard
              key={idx}
              product={{
                ...prod,
                tag: prod.isNew ? "New" : undefined,
              }}
            />
          ))}
        </div>

        {/* Elegant Bottom Footer Navigation Link */}
        <div className="mt-14 md:mt-16 text-center">
          <a
            className="inline-block border border-primary/30 text-primary px-10 py-3 rounded-md font-sans font-medium text-[13px] tracking-wide hover:bg-primary hover:text-white transition-all shadow-sm"
            href="#"
          >
            View All Collections
          </a>
        </div>
      </div>
    </section>
  );
}
