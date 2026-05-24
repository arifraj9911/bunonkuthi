import React from "react";
import Image from "next/image";
import { FiFacebook, FiInstagram } from "react-icons/fi";
import { FaTiktok } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { BsTelephone, BsGeoAlt } from "react-icons/bs";
import { siteData } from "@/data";

export default function Footer() {
  return (
    <footer className="bg-[#E8E4DA] text-[#2E1A0F] pt-16 pb-10">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-[1.6fr_1fr_1fr_1fr] gap-10 mb-16">
          {/* Brand Column */}
          <div className="flex flex-col gap-5">
            <a className="flex items-center gap-3" href="#">
              <Image
                alt="Bunonkuthi Logo"
                className="h-10 w-10 object-contain opacity-80"
                src={siteData.logo}
                width={40}
                height={40}
              />
              <span className="font-serif text-[20px] font-bold text-primary tracking-wide">
                Bunonkuthi
              </span>
            </a>
            <p className="font-sans text-[13px] text-[#2E1A0F]/70 leading-relaxed max-w-[352px]">
              Preserving the timeless artistry of Bengal's weaving heritage. Our
              pieces are more than attire; they are stories woven in silk and
              cotton.
            </p>
            <div className="flex gap-3 mt-1">
              <a
                className="w-8 h-8 rounded-full border border-[#2E1A0F]/20 flex items-center justify-center text-[#2E1A0F]/70 hover:text-[#2E1A0F] hover:border-[#2E1A0F]/50 transition-all"
                href="#"
                aria-label="Facebook"
              >
                <FiFacebook size={15} />
              </a>
              <a
                className="w-8 h-8 rounded-full border border-[#2E1A0F]/20 flex items-center justify-center text-[#2E1A0F]/70 hover:text-[#2E1A0F] hover:border-[#2E1A0F]/50 transition-all"
                href="#"
                aria-label="Instagram"
              >
                <FiInstagram size={15} />
              </a>
              <a
                className="w-8 h-8 rounded-full border border-[#2E1A0F]/20 flex items-center justify-center text-[#2E1A0F]/70 hover:text-[#2E1A0F] hover:border-[#2E1A0F]/50 transition-all"
                href="#"
                aria-label="TikTok"
              >
                <FaTiktok size={14} />
              </a>
            </div>
          </div>

          {/* Shop Column */}
          <div>
            <h4 className="font-sans text-[11px] font-semibold text-[#2E1A0F] mb-6 uppercase tracking-[0.2em]">
              Shop
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                "Jamdani Saree",
                "Pure Silk Collection",
                "Muslin Heritage",
                "Bengal Cotton",
              ].map((item) => (
                <li key={item}>
                  <a
                    className="font-sans text-[13px] text-[#2E1A0F]/70 hover:text-[#2E1A0F] transition-colors"
                    href="#"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Information Column */}
          <div>
            <h4 className="font-sans text-[11px] font-semibold text-[#2E1A0F] mb-6 uppercase tracking-[0.2em]">
              Information
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                "About Us",
                "Our Artisans",
                "Shipping Policy",
                "Return & Exchanges",
              ].map((item) => (
                <li key={item}>
                  <a
                    className="font-sans text-[13px] text-[#2E1A0F]/70 hover:text-[#2E1A0F] transition-colors"
                    href="#"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="font-sans text-[11px] font-semibold text-[#2E1A0F] mb-6 uppercase tracking-[0.2em]">
              Contact
            </h4>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-2.5">
                <HiOutlineMail
                  size={15}
                  className="mt-0.5 text-[#2E1A0F]/60 shrink-0"
                />
                <span className="font-sans text-[13px] text-[#2E1A0F]/70">
                  info@bunonkuthi.com
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <BsTelephone
                  size={14}
                  className="mt-0.5 text-[#2E1A0F]/60 shrink-0"
                />
                <span className="font-sans text-[13px] text-[#2E1A0F]/70">
                  +880 17XX-XXXXXX
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <BsGeoAlt
                  size={15}
                  className="mt-0.5 text-[#2E1A0F]/60 shrink-0"
                />
                <span className="font-sans text-[13px] text-[#2E1A0F]/70">
                  Banani, Dhaka, Bangladesh
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        {/* Fixed: Modified flex alignments to stack on mobile and space-between on desktop layouts */}
        <div className="border-t border-[#2E1A0F]/10 pt-8 flex flex-col md:flex-row items-center md:justify-between gap-4 text-center md:text-left">
          <p className="font-sans text-[11px] text-[#2E1A0F]/50 uppercase tracking-[0.2em]">
            © 2024 Bunonkuthi. All Rights Reserved.
          </p>
          <div className="flex gap-6">
            <a
              className="font-sans text-[11px] text-[#2E1A0F]/50 uppercase tracking-[0.2em] hover:text-[#2E1A0F] transition-colors"
              href="#"
            >
              Privacy Policy
            </a>
            <a
              className="font-sans text-[11px] text-[#2E1A0F]/50 uppercase tracking-[0.2em] hover:text-[#2E1A0F] transition-colors"
              href="#"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
