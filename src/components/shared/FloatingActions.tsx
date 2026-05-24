"use client";

import React, { useState, useEffect } from "react";
import { FiArrowUp } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

export default function FloatingActions() {
  const [isVisible, setIsVisible] = useState(false);

  // Read WhatsApp number from environment variable or default to a demo number
  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "01910894193";
  const whatsappUrl = `https://wa.me/${whatsappNumber}`;

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3.5 z-[99] items-center">
      {/* Floating WhatsApp Action Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-11 h-11 md:w-12 md:h-12 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-105 hover:bg-[#20ba5a] active:scale-95 transition-all duration-300 group cursor-pointer"
        aria-label="Contact us on WhatsApp"
      >
        <FaWhatsapp
          size={20}
          className="transition-transform group-hover:rotate-6 md:text-2xl"
        />
      </a>

      {/* Floating Scroll to Top Action Button */}
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="w-11 h-11 md:w-12 md:h-12 bg-primary text-white rounded-full flex items-center justify-center shadow-lg hover:scale-105 hover:bg-primary/90 active:scale-95 transition-all duration-300 animate-fadeIn cursor-pointer"
          aria-label="Scroll to top"
        >
          <FiArrowUp size={20} />
        </button>
      )}
    </div>
  );
}
