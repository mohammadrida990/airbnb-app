import React from "react";
import ExploreCard from "./exploreCard";
import { getExplore } from "../utils/api";
import { ExploreData } from "../types/app";
import MainHeading from "./mainHeading";

const Explore = async () => {
  const exploreData: ExploreData = await getExplore();

  return (
    <section className="pt-4">
      <div className="container">
        <MainHeading title="Explore nearby" />

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4">
          {exploreData.map((item) => (
            <ExploreCard key={item.img} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Explore;
