"use client"

import Image from "next/image"

export default function SiteFooter() {
    return (
        <div className="max-w-6xl mx-auto px-4 mt-24 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            {/* LEFT IMAGE */}
            <div className="flex justify-center md:justify-start">
              <Image
                src="/images/Footer-illustration.png" 
                alt="Community"
                width={350}
                height={350}
                className=""
              />
            </div>

            {/* RIGHT CONTENT */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4 leading-snug">
                How to design your site footer like 
                we did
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
    )
}