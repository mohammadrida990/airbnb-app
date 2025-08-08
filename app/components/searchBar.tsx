"use client";
import { Search, UsersIcon } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import { DateRangePicker, RangeKeyDict } from "react-date-range";
import "react-date-range/dist/styles.css"; // main style file
import "react-date-range/dist/theme/default.css"; // theme css file

const SearchBar = ({ placeholder }: { placeholder?: string }) => {
  const [input, setInput] = useState("");
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [numOfGuests, setNumOfGuests] = useState(1);

  const selectionRange = {
    startDate,
    endDate,
    key: "selection",
  };

  const handleSelect = (ranges: RangeKeyDict) => {
    setStartDate(ranges.selection.startDate as Date);
    setEndDate(ranges.selection.endDate as Date);
  };

  return (
    <>
      <div className="flex items-center md:shadow-sm py-2 md:border-2 rounded-full">
        <input
          type="text"
          placeholder={placeholder || "Start your search"}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-grow bg-transparent pl-5 outline-none text-gray-600 text-sm placeholder-gray-400"
        />

        <Search className="hidden md:inline-flex bg-red-400 md:mx-2 p-2 rounded-full w-8 h-8 text-white cursor-pointer" />
      </div>

      {input && (
        <div className="top-[100%] left-[50%] absolute flex flex-col col-span-3 mx-auto translate-x-[-50%]">
          <DateRangePicker
            ranges={[selectionRange]}
            onChange={handleSelect}
            rangeColors={["#FD5B61"]}
            minDate={new Date()}
          />

          <div className="flex items-center bg-white p-4 border-b">
            <h2 className="flex-grow font-semibold text-2xl">
              Number of Guests
            </h2>
            <UsersIcon className="h-5" />
            <input
              type="number"
              className="pl-2 outline-none w-12 text-red-400 text-lg"
              value={numOfGuests}
              min={1}
              onChange={(e) => setNumOfGuests(Number(e.target.value))}
            />
            *
          </div>

          <div className="flex items-center bg-white p-5">
            <button
              type="button"
              className="flex-grow text-gray-500"
              onClick={() => setInput("")}
            >
              Cancel
            </button>

            <Link
              href={{
                pathname: "/search",
                search: `?location=${input}&startDate=${startDate.toISOString()}&endDate=${endDate.toISOString()}&numOfGuests=${numOfGuests}`,
              }}
              onClick={() => setInput("")}
              className="flex-grow text-red-400"
            >
              Search
            </Link>
          </div>
        </div>
      )}
    </>
  );
};

export default SearchBar;
