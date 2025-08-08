import Image from "next/image";
import Link from "next/link";
import React from "react";

type OutdoorsProps = {
  img: string;
  title: string;
  desc: string;
  linkText: string;
};

const Outdoors = ({ img, title, desc, linkText }: OutdoorsProps) => {
  return (
    <section>
      <div className="relative pt-6 cursor-pointer container">
        <div className="relative min-w-[300px] h-96">
          <Image
            src={img}
            fill
            className="-z-10 rounded-2xl object-cover"
            alt="GreatestOutdoors-Img"
          />
        </div>

        <div className="top-32 left-12 absolute">
          <h3 className="mb-3 w-64 text-4xl">{title}</h3>

          <p>{desc}</p>

          <Link
            href="/"
            className="block block bg-gray-900 mt-5 px-4 py-2 rounded-lg w-fit text-white text-sm"
          >
            {linkText}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Outdoors;
