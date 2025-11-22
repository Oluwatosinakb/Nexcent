"use client";

import Image from "next/image";

const stats = [
  {
    icon: "/icons/members.svg", 
    value: "2,245,341",
    label: "Members",
  },
  {
    icon: "/icons/club.svg",
    value: "46,328",
    label: "Clubs",
  },
  {
    icon: "/icons/events.svg",
    value: "828,867",
    label: "Event Bookings",
  },
  {
    icon: "/icons/payments.svg",
    value: "1,926,436",
    label: "Payments",
  },
];

export default function LocalBusinessReinvent() {
  return (
    <section className="w-full bg-gray-50 py-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 px-6">
        
        {/* LEFT TEXT BLOCK */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 leading-snug mb-3">
            Helping a local <br />
            <span className="text-green-600">business reinvent itself</span>
          </h2>

          <p className="text-gray-500">
            We reached here with our hard work and dedication
          </p>
        </div>

        {/* RIGHT STATS GRID */}
        <div className="grid grid-cols-2 gap-x-10 gap-y-10">
          {stats.map((item, i) => (
            <div key={i} className="flex items-start gap-3">
              <Image
                src={item.icon}
                alt={item.label}
                width={40}
                height={40}
              />
              <div>
                <h3 className="text-2xl font-semibold text-gray-800">
                  {item.value}
                </h3>
                <p className="text-gray-500 text-sm">{item.label}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
