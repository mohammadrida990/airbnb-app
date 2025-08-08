import React from "react";
import { LiveItem } from "../types/app";
import Image from "next/image";

const LiveCard = ({ img, title }: LiveItem) => {
  return (
    <div className="hover:scale-105 transition duration-300 ease-out cursor-pointer transform">
      <div className="relative w-80 h-80">
        <Image src={img} alt="LiveCard-Img" fill />
      </div>

      <h3 className="mt-3 text-2xl">{title}</h3>
    </div>
  );
};

export default LiveCard;
