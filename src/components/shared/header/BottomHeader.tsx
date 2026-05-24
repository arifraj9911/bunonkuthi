"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { siteData } from "@/data";
import {
  FiSearch,
  FiUser,
  FiHeart,
  FiShoppingBag,
  FiMenu,
  FiX,
} from "react-icons/fi";

const NAV_ITEMS = ["Home", "Shop", "Blog", "About", "Contact"];

export default function BottomHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const getHref = (item: string) => {
    if (item === "Home") return "/";
    return `/${item.toLowerCase()}`;
  };

  const isActiveLink = (item: string) => {
    const href = getHref(item);
    if (href === "/") return pathname === "/";
    return pathname === href || pathname?.startsWith(href + "/");
  };

  return (
    <>
      {/* ── Sticky Nav ── */}
      <nav className="bg-[#FBF9F4]/95 backdrop-blur-md border-b border-[#2E1A0F]/10 sticky top-0 w-full z-[50] shadow-sm">
        <div className="container mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
          {/* LEFT — Hamburger (mobile) / hidden (desktop) */}
          <div className="flex items-center lg:hidden w-8">
            <button
              onClick={() => setIsMenuOpen(true)}
              className="text-[#2E1A0F] p-1 focus:outline-none transition-colors cursor-pointer"
              aria-label="Toggle Menu"
            >
              <FiMenu size={22} />
            </button>
          </div>

          {/* CENTER — Logo */}
          <a
            className="flex items-center gap-2 md:gap-3 absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0 lg:left-auto"
            href="/"
          >
            <Image
              alt="Bunonkuthi Logo"
              className="h-10 w-10 md:h-12 md:w-12 object-contain"
              src={siteData.logo}
              width={48}
              height={48}
              priority
            />
            <span className="font-serif text-[20px] md:text-[22px] font-bold text-[#2E1A0F] tracking-wide">
              Bunonkuthi
            </span>
          </a>

          {/* Desktop nav links — between logo and icons */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = isActiveLink(item);
              return (
                <a
                  key={item}
                  href={getHref(item)}
                  className={`font-sans text-[13px] tracking-wide transition-all pb-1 duration-200 ${
                    isActive
                      ? "text-[#2E1A0F] border-b-2 border-[#2E1A0F] font-semibold"
                      : "text-[#2E1A0F]/60 hover:text-[#2E1A0F]"
                  }`}
                >
                  {item}
                </a>
              );
            })}
          </div>

          {/* RIGHT — icons */}
          <div className="flex items-center text-[#2E1A0F]">
            {/* Desktop only: Search + Account */}
            <button
              className="hover:text-[#2E1A0F]/60 transition-colors p-1 cursor-pointer hidden lg:block"
              aria-label="Search"
            >
              <FiSearch size={20} />
            </button>
            <button
              className="hover:text-[#2E1A0F]/60 transition-colors p-1 hidden lg:block cursor-pointer ml-3"
              aria-label="Account"
            >
              <FiUser size={20} />
            </button>

            {/* Mobile + Desktop: Wishlist */}
            <button
              className="hover:text-[#2E1A0F]/60 transition-colors p-1 cursor-pointer lg:ml-3"
              aria-label="Wishlist"
            >
              <FiHeart size={20} />
            </button>

            {/* Mobile + Desktop: Cart */}
            <button
              className="hover:text-[#2E1A0F]/60 transition-colors p-1 relative cursor-pointer ml-1 lg:ml-3"
              aria-label="Shopping Bag"
            >
              <FiShoppingBag size={20} />
              <span className="absolute -top-1 -right-1 bg-[#543A25] text-[#FBF9F4] text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold shadow-sm">
                2
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* ── Overlay ── */}
      <div
        aria-hidden="true"
        onClick={() => setIsMenuOpen(false)}
        className={`fixed inset-0 h-screen w-screen bg-black/50 z-[80] transition-opacity duration-300 ${
          isMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* ── Slide-in Drawer ── */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={`fixed top-0 left-0 h-screen w-[300px] max-w-[85vw] z-[90] shadow-2xl flex flex-col transition-transform duration-300 ease-in-out ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{ backgroundColor: "#FBF9F4" }}
      >
        {/* Drawer header */}
        <div className="px-5 py-4 border-b border-[#2E1A0F]/10 flex items-center justify-between flex-shrink-0">
          <a
            className="flex items-center gap-2"
            href="/"
            onClick={() => setIsMenuOpen(false)}
          >
            <Image
              alt="Bunonkuthi Logo"
              className="h-8 w-8 object-contain"
              src={siteData.logo}
              width={32}
              height={32}
            />
            <span className="font-serif text-[18px] font-bold text-[#2E1A0F] tracking-wide">
              Bunonkuthi
            </span>
          </a>
          <button
            onClick={() => setIsMenuOpen(false)}
            className="text-[#2E1A0F] p-1 cursor-pointer hover:text-[#2E1A0F]/60 transition-colors"
            aria-label="Close Menu"
          >
            <FiX size={22} />
          </button>
        </div>

        {/* Search input inside drawer */}
        <div className="px-5 py-4 border-b border-[#2E1A0F]/10 flex-shrink-0">
          <div className="flex items-center gap-2.5 bg-[#2E1A0F]/[0.06] rounded-lg px-3.5 py-2.5">
            <FiSearch size={15} className="text-[#2E1A0F]/50 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-transparent font-sans text-[13px] text-[#2E1A0F] placeholder:text-[#2E1A0F]/40 outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="text-[#2E1A0F]/40 hover:text-[#2E1A0F]/70 transition-colors"
              >
                <FiX size={13} />
              </button>
            )}
          </div>
        </div>

        {/* Drawer nav links */}
        <div className="flex-1 py-4 px-5 flex flex-col gap-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const isActive = isActiveLink(item);
            return (
              <a
                key={item}
                href={getHref(item)}
                onClick={() => setIsMenuOpen(false)}
                className={`font-sans text-[14px] px-3 py-3 rounded-md transition-colors ${
                  isActive
                    ? "text-[#2E1A0F] font-semibold bg-[#2E1A0F]/[0.08] border-l-2 border-[#2E1A0F]"
                    : "text-[#2E1A0F]/70 hover:text-[#2E1A0F] hover:bg-[#2E1A0F]/5"
                }`}
              >
                {item}
              </a>
            );
          })}
        </div>

        {/* Drawer footer */}
        <div
          className="px-5 py-4 border-t border-[#2E1A0F]/10 flex items-center justify-between flex-shrink-0"
          style={{ backgroundColor: "#FBF9F4" }}
        >
          <button
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center gap-1.5 font-sans text-[13px] text-[#2E1A0F] font-medium cursor-pointer hover:text-[#2E1A0F]/60 transition-colors"
          >
            <FiUser size={16} />
            Profile
          </button>
        </div>
      </div>
    </>
  );
}
