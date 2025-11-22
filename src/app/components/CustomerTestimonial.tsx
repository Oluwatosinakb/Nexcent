"use client";

import Image from "next/image";

const logos = [
  "/logos/logo1.svg",
  "/logos/logo2.svg",
  "/logos/logo3.svg",
  "/logos/logo4.svg",
  "/logos/logo5.svg",
  "/logos/logo6.svg",
];

export default function CustomerTestimonial() {
  return (
    <section className="w-full bg-gray-50 py-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 px-6 items-center">

        {/* LEFT IMAGE */}
        <div className="flex justify-center md:justify-start">
          <Image
            src="/images/tesla.png" 
            alt="Customer Review"
            width={350}
            height={350}
            className="rounded-xl max-w-sm"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div>
          <p className="text-gray-600 leading-relaxed mb-4">
            Maecenas dignissim justo eget nulla rutrum molestie. Maecenas
            lobortis sem dui, vel rutrum risus tincidunt ullamcorper. Proin eu
            enim metus. Vivamus sed libero ornare, tristique quam in, gravida
            enim. Nullam ut molestie arcu, at hendrerit elit. Morbi laoreet elit
            at ligula molestie, nec molestie mi blandit. Suspendisse cursus
            tellus sed augue ultricies, quis tristique nulla sodales.
          </p>

          <h3 className="text-green-600 font-semibold text-lg">Tim Smith</h3>
          <p className="text-gray-500 text-sm mb-8">
            British Dragon Boat Racing Association
          </p>

          {/* LOGOS */}
          <div className="flex flex-wrap items-center gap-6 mb-8">
            {logos.map((logo, i) => (
              <Image
                key={i}
                src={logo}
                alt={`logo-${i}`}
                width={45}
                height={45}
                className="opacity-80 hover:opacity-100 transition"
              />
            ))}
          </div>

          {/* LINK */}
          <a
            href="#"
            className="text-green-600 font-medium flex items-center gap-2 hover:opacity-80 transition"
          >
            Meet all customers
            <span>→</span>
          </a>
        </div>

      </div>
    </section>
  );
}
