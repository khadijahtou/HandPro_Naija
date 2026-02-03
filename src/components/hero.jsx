import { MapPin } from "lucide-react";
import React from "react";

function Hero() {
  return (
    <div className="p-2 md:px-4 md:py-5 bg-gray-100 flex flex-col gap-3 justify-between">
      <div className="text-center border w-52 mx-auto p-1 rounded bg-zinc-300">
        {" "}
        <MapPin className="w-3 h-3 inline-block mr-1" />
        Serving Abuja, Nigeria
      </div>
      <h2 className=" text-48px md:text-5xl text-center text-black font-bold">
        Find Trusted Artisans in Abuja -Fast, Verified, Reliable And Hassel-Free
      </h2>
      <p className="text-sm md:text-[18px] text-center">
        Connect with verified plumbers, electricians, carpenters, painters, and
        more. Quality workmanship, transparent pricing, guaranteed satisfaction
      </p>
      <div className="flex  flex-row justify-center gap-2">
        <button className="border-black border p-2 rounded text-[16px]">
          Browse Artisan
        </button>
        <button className="border bg-amber-800 rounded p-2 text-[16px]">
          {" "}
          How it Works
        </button>
      </div>
    </div>
  );
}

export default Hero;
