import React from "react";
import { FiGlobe } from "react-icons/fi";
import { IoLocationOutline } from "react-icons/io5";

export default function TopHeader() {
  return (
    <div className="bg-surface-container-highest text-on-surface-variant py-2 font-label-md text-[12px] z-50 relative w-full border-b border-outline-variant/10">
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        {/* Left Section: Language & Location */}
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 cursor-pointer hover:text-primary transition-colors">
            <FiGlobe className="text-[14px]" />
            <span>BDT | EN</span>
          </span>
          <span className="hidden md:flex items-center gap-1.5 cursor-pointer hover:text-primary transition-colors">
            <IoLocationOutline className="text-[15px]" />
            <span>Dhaka, Bangladesh</span>
          </span>
        </div>

        {/* Center Section: Shipping Promo */}
        <div className="text-center flex-1 hidden md:block">
          <span className="text-muted-foreground">
            Free shipping on orders over BDT 10,000.{" "}
          </span>
          <a
            className="underline hover:text-primary transition-colors font-medium"
            href="#"
          >
            Shop Now
          </a>
        </div>

        {/* Right Section: Support & Track Order */}
        <div className="flex items-center gap-4">
          <a className="hover:text-primary transition-colors" href="#">
            Support
          </a>
          <a className="hover:text-primary transition-colors" href="#">
            Track Order
          </a>
        </div>
      </div>
    </div>
  );
}
