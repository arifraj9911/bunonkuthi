"use client";

import React, { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      alert(`Thank you for subscribing, ${email}!`);
      setEmail("");
    }
  };

  return (
    <section className="py-12 md:py-24 bg-gradient-to-b from-tertiary to-white text-center border-b border-outline-variant/20">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-2xl mx-auto flex flex-col items-center">
          <h2 className="font-serif text-[32px] md:text-[40px] text-neutral font-medium mb-4 tracking-wide">
            Join The Heritage Circle
          </h2>
          <p className="font-sans text-[14px] md:text-[15px] text-neutral/60 mb-8 leading-relaxed max-w-lg text-center">
            Subscribe to receive updates on new collections, exclusive previews,
            and styling inspiration directly to your inbox.
          </p>
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 w-full max-w-md justify-center"
          >
            <input
              className="flex-1 bg-tertiary border border-neutral/15 rounded-md px-5 py-3 focus:outline-none focus:border-neutral/40 transition-colors text-neutral placeholder:text-neutral/40 font-sans text-[14px] shadow-sm"
              placeholder="Your Email Address"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button
              type="submit"
              className="bg-primary text-white px-8 py-3 rounded-md font-sans font-semibold text-[13px] tracking-wider uppercase hover:opacity-90 transition-all active:scale-95 shadow-sm cursor-pointer"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
