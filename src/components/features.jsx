import { Clock, MapPin, Shield, Star } from "lucide-react";
import React from "react";

function Features() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 py-16 px-4 gap-8 bg-white">
      <div className="p-4 flex flex-col items-center ">
        <Shield className="w-8 h-8   text-yellow-900 bg-gray-200 border rounded" />
        <h2 className="text-[26px] font-medium">100% Verified</h2>
        <p className="text-[18px] text-gray-400 pl-3 pt-2 leading-relaxed">
          Every artisan is thoroughly vetted and verified for your safety and
          peace of mind.
        </p>
      </div>
      <div className="p-4 flex flex-col items-center">
        <MapPin className="w-8 h-8   text-yellow-900 bg-gray-200 border rounded" />
        <h2 className="text-[26px] font-medium">Location-Based</h2>
        <p className="text-[18px] text-gray-400 pl-3 pt-2 leading-relaxed">
          Find artisans near you in Abuja with real-time distance and
          availability information.
        </p>
      </div>
      <div className="p-4 flex flex-col items-center ">
        <Star className="w-8 h-8   text-yellow-900 bg-gray-200 border rounded" />
        <h2 className="text-[26px] font-medium">Rated & Reviewed</h2>
        <p className="text-[18px]  text-gray-400 pt-2 leading-relaxed pl-3">
          Read genuine reviews from customers and make informed decisions about
          your hire.
        </p>
      </div>
      <div className="p-4 flex flex-col items-center ">
        <Clock className="w-8 h-8   text-yellow-900 bg-gray-200 border rounded" />
        <h2 className="text-[26px] font-medium">Quick Booking</h2>
        <p className="text-[18px] text-gray-400 pl-3 pt-2 leading-relaxed">
          Schedule services instantly at your convenience
        </p>
      </div>
    </div>
  );
}

export default Features;
