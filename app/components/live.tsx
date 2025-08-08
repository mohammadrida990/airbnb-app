import React from "react";
import MainHeading from "./mainHeading";
import { getLiveData } from "../utils/api";
import { LiveData } from "../types/app";
import LiveCard from "./liveCard";

const Live = async () => {
  const data: LiveData = await getLiveData();

  return (
    <section className="py-6">
      <div className="container">
        <MainHeading title="Live anywhere" />

        <div className="flex space-x-3 -ml-3 p-3 overflow-scroll no-scrollBar">
          {data.map((item) => (
            <LiveCard key={item.img} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Live;
