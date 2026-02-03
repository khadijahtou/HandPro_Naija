import React from "react";

function Work() {
  return (
    <div className="bg-gray-200 text-center p-12">
      <h3 className=" text-center md:text-[26px] text-[16px] font-bold">
        How It Works
      </h3>
      <p className="mt-2 text-[18px]">Get your job done in 3 simple steps</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3 ">
        <div className="text-center flex flex-col  items-center  ">
          <h2 className="border w-12 h-12  rounded-full bg-amber-800 py-2 text-center ">
            1
          </h2>
          <h3 className="text-[24px] font-semibold">Browse & Select</h3>
          <p className="text-gray-500">
            Search for artisans by category, view profiles, ratings, and past
            work to find the perfect match.
          </p>
        </div>
        <div className="text-center flex flex-col  items-center">
          <h2 className="border w-12 h-12  rounded-full bg-amber-800 py-2 text-center ">
            2
          </h2>
          <h3 className="text-[24px] font-semibold">Book & Pay</h3>
          <p className="text-gray-500">
            Schedule your service, provide job details, and make secure payment
            through our platform.
          </p>
        </div>
        <div className="text-center flex flex-col  items-center">
          <h2 className="border w-12 h-12  rounded-full bg-amber-800 py-2 text-center ">
            3
          </h2>
          <h3 className="text-[24px] font-semibold">Rate & Review</h3>
          <p className="text-gray-500">
            After job completion, rate the artisan and share your experience to
            help others make informed decisions.{" "}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Work;
