"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section className="w-full " style={{ backgroundColor: "#F5F5F7" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24 grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT TEXT */}
        <div>
          <h1 className="text-4xl md:text-4xl font-semibold leading-tight text-[#5A5A5A]">
            Lessons and insights
            <br />
            <span className="text-[#4CAF4F] font-semibold">from 8 years</span>
          </h1>

          <p className="text-gray-600 mt-4">
            Where to grow your business as a photographer: site or social media?
          </p>

          <button className="mt-8 bg-[#43A046] px-6 py-3 rounded-md text-white font-medium">
            Register
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center md:justify-end">
          <Image
            src="/images/hero-illustration.png" 
            alt="Hero Illustration"
            width={450}
            height={450}
            className="object-contain"
          />
        </div>
      </div>

      {/* SLIDER DOTS */}
      <div className="flex justify-center items-center gap-2 pb-6">
        <span className="w-3 h-3 rounded-full bg-[#43A046]"></span>
        <span className="w-3 h-3 rounded-full bg-[#4CAF4F80]"></span>
        <span className="w-3 h-3 rounded-full bg-[#4CAF4F80]"></span>
      </div>
    </section>
  );
}
