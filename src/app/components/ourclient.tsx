"use client";

import Image from "next/image";

export default function OurClients() {
  const clients = [
    "/clients/logo1.png",
    "/clients/logo2.png",
    "/clients/logo3.png",
    "/clients/logo4.png",
    "/clients/logo5.png",
    "/clients/logo6.png",
    "/clients/logo7.png",
  ];

  return (
    <section className="w-full bg-white py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 text-center">

        {/* Heading */}
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-800">
          Our Clients
        </h2>
        <p className="text-gray-600 mt-2">
          We have been working with some Fortune 500+ clients
        </p>

        {/* Logos */}
        <div className="mt-12 grid grid-cols-3 md:grid-cols-7 gap-8 place-items-center">
          {clients.map((logo, index) => (
            <Image
              key={index}
              src={logo}
              alt={`Client Logo ${index + 1}`}
              width={80}
              height={80}
              className="object-contain grayscale hover:grayscale-0 transition"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
