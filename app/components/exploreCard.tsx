import React from "react";
import { ExploreItem } from "../types/app";
import SafeImage from "./safeImage ";

type ExploreItemProps = ExploreItem;

const ExploreCard = ({ distance, img, location }: ExploreItemProps) => {
  return (
    <div className="flex items-center space-x-4 hover:bg-gray-100 m-2 mt-5 hover:scale-105 transition duration-200 ease-out cursor-pointer transform">
      <div className="relative w-16 h-16">
        <SafeImage
          src={img}
          alt="ExploreCard-Img"
          fill
          className="rounded-2xl"
        />
      </div>

      <div>
        <h2>{location}</h2>

        <h3 className="text-gray-500">{distance}</h3>
      </div>
    </div>
  );
};

export default ExploreCard;
