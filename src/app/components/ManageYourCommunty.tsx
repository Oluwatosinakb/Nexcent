"use client";

import Image from "next/image";

const features = [
  {
    title: "Membership Organisations",
    desc: "Our membership management software provides full automation of membership renewals and payments",
    icon: "/icons/membership.svg", 
  },
  {
    title: "National Associations",
    desc: "Our membership management software provides full automation of membership renewals and payments",
    icon: "/icons/association.svg",
  },
  {
    title: "Clubs And Groups",
    desc: "Our membership management software provides full automation of membership renewals and payments",
    icon: "/icons/clubs.svg",
  },
];

export default function ManageYourCommunity() {
  return (
    <section className="w-full py-20">
      {/* TOP HEADING */}
      <div className="text-center max-w-3xl mx-auto mb-16 px-4">
        <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-2">
          Manage your entire community
          <br /> in a single system
        </h2>
        <p className="text-gray-500">Who is Nextcent suitable for?</p>
      </div>

      {/* FEATURE */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto px-4">
        {features.map((item, i) => (
          <div
            key={i}
            className="bg-white p-8 text-center border border-gray-100"
          >
            <div className="flex justify-center mb-6">
              <Image
                src={item.icon}
                alt={item.title}
                width={60}
                height={60}
              />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              {item.title}
            </h3>
            <p className="text-gray-500 text-sm">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* BOTTOM SECTION */}
      <div className="max-w-6xl mx-auto px-4 mt-24 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        {/* LEFT IMAGE */}
        <div className="flex justify-center md:justify-start">
          <Image
            src="/images/community-illustration.png" 
            alt="Community"
            width={350}
            height={350}
            className=""
          />
        </div>

        {/* RIGHT CONTENT */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4 leading-snug">
            The unseen of spending three
            <br /> years at Pixelgrade
          </h2>

          <p className="text-gray-500 text-sm leading-relaxed mb-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet justo ipsum.
            Sed accumsan quam vitae est varius fringilla. Pellentesque placerat vestibulum lorem
            sed porta. Nullam mattis tristique iaculis. Nullam pulvinar sit amet risus pretium
            auctor. Etiam quis massa pulvinar, aliquam quam vitae, tempus sem. Donec elementum
            pulvinar odio.
          </p>

          <button className="bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700 transition">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}
