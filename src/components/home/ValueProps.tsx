import React from "react";
import { FiTruck, FiLock, FiAward } from "react-icons/fi";
import { IoHammerOutline } from "react-icons/io5";

export const valueProps = [
  {
    icon: <FiTruck size={20} />,
    title: "Fast Delivery",
    desc: "Across Bangladesh",
  },
  {
    icon: <FiLock size={19} />,
    title: "Secure Payment",
    desc: "100% safe transactions",
  },
  {
    icon: <FiAward size={21} />,
    title: "Premium Quality",
    desc: "Authentic materials",
  },
  {
    icon: <IoHammerOutline size={20} className="-rotate-45" />,
    title: "Artisan Crafted",
    desc: "Handwoven with care",
  },
];

export default function ValueProps() {
  return (
    <section className="py-8 md:py-16 bg-[#FDFCF9] border-t border-b border-outline-variant/30 shadow-[inset_0_2px_8px_rgba(0,0,0,0.015)]">
      <div className="container mx-auto px-4 md:px-8 grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
        {valueProps.map((prop, idx) => (
          <div
            key={idx}
            className={`
              flex flex-col items-center text-center w-full
              /* mobile: no card styling */
              bg-transparent border-0 shadow-none rounded-none p-4
              /* md+: full card */
              md:bg-white md:border md:border-[#23120b]/[0.08] md:rounded-xl md:p-8
              md:shadow-[0_2px_6px_rgba(0,0,0,0.015)]
              md:hover:shadow-md md:hover:border-primary/30
              transition-all duration-300
            `}
          >
            <div className="w-11 h-11 md:w-12 md:h-12 rounded-xl bg-tertiary flex items-center justify-center text-primary mb-3 md:mb-4 shadow-sm">
              {prop.icon}
            </div>

            <h3 className="font-sans font-semibold text-[13px] md:text-[15px] text-neutral mb-0.5 md:mb-1 leading-snug">
              {prop.title}
            </h3>

            <p className="font-sans text-[11px] md:text-[13px] text-neutral/70 tracking-normal leading-snug">
              {prop.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
