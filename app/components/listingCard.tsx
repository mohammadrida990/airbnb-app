import React from "react";
import { ListingCardItem } from "../types/app";
import { HeartIcon, StarIcon } from "lucide-react";
import SafeImage from "./safeImage ";

const ListingCard = ({
  description,
  img,
  location,
  price,
  star,
  title,
  total,
}: ListingCardItem) => {
  return (
    <div className="flex hover:opacity-80 hover:shadow-lg px-2 py-2 pr-4 first:border-t border-b transition duration-200 ease-out cursor-pointer">
      <div className="relative flex-shrink-0 w-40 md:w-80 h-24 md:h-52">
        <SafeImage
          src={img}
          fill
          className="rounded-2xl object-cover"
          alt="Listing-Card"
        />
      </div>

      <div className="flex flex-col flex-grow pl-5">
        <div className="flex justify-between">
          <p>{location}</p>

          <HeartIcon className="h-7 cursor-pointer" />
        </div>

        <h4 className="text-xl">{title}</h4>

        <div className="pt-2 border-b w-10" />

        <p className="flex-grow pt-2 text-gray-500 text-sm">{description}</p>

        <div className="flex justify-between items-end pt-5">
          <p className="flex items-center">
            <StarIcon className="h-5 text-red-400" />

            {star}
          </p>

          <div>
            <p className="pb-2 font-semibold text-lg lg:text-2xl">{price}</p>

            <p className="font-extralight text-right">{total}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingCard;
