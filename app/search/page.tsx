import React from "react";
import Header from "../components/header";
import Footer from "../components/footer";
import { format } from "date-fns";
import { getSearchResult } from "../utils/api";
import { SearchResultData } from "../types/app";
import ListingCard from "../components/listingCard";
import Map from "../components/map";

const SearchResult = async ({
  searchParams,
}: {
  searchParams: Promise<{
    startDate: string;
    endDate: string;
    numOfGuests: string;
    location: string;
  }>;
}) => {
  const { startDate, endDate, location, numOfGuests } = await searchParams;

  let formattedStartDate;
  let formattedEndDate;
  if (startDate && endDate) {
    formattedStartDate = format(new Date(startDate), "dd MMMM yy");
    formattedEndDate = format(new Date(endDate), "dd MMMM yy");
  }
  const range = `${formattedStartDate} - ${formattedEndDate}`;

  const filters = [
    "Cancellation Flexibility",
    "Type of Place",
    "Price",
    "Rooms and Beds",
    "More filters",
  ];

  const searchResultData: SearchResultData = await getSearchResult();

  return (
    <>
      <Header placeholder={`${location} | ${range} | ${numOfGuests} guests`} />

      <main>
        <section className="">
          <div className="flex container">
            <div className="pt-14 pl-5">
              <p className="text-xs">
                300+ Stays - {range} - for {numOfGuests} guests
              </p>

              <h1 className="mt-2 mb-6 font-semibold text-3xl">
                Stays in {location}
              </h1>

              <div className="hidden lg:inline-flex space-x-3 mb-5 text-gray-800 whitespace-nowrap">
                {filters.map((filter) => (
                  <button type="button" className="filter-btn" key={filter}>
                    {filter}
                  </button>
                ))}
              </div>

              <div>
                {searchResultData.map((item, index) => (
                  <ListingCard key={index} {...item} />
                ))}
              </div>
            </div>

            <div className="min-w-[600px] h-[600px]">
              <Map searchResultData={searchResultData} />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default SearchResult;
