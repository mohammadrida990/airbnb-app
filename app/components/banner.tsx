import Image from "next/image";
import React from "react";

const Banner = () => {
  return (
    <div className="relative h-[300px] sm:h-[400px] lg:h-[500px]">
      <Image
        src="/assets/banner.jpg"
        alt=""
        className="object-center object-cover"
        fill
      />

      <div className="top-1/2 absolute w-full text-center">
        <p className="text-white text-sm sm:text-lg">
          not sure where to go ? perfect...
        </p>

        <button className="bg-white shadow-md hover:shadow-xl px-10 py-4 rounded-full font-bold text-purple-500 active:scale-90 transition duration-150 cursor-pointer">
          iam flexible
        </button>
      </div>
    </div>
  );
};

export default Banner;
