import Image from "next/image";
import Link from "next/link";
import React from "react";
import SearchBar from "./searchBar";
import NavBar from "./navBar";

const Header = ({ placeholder }: { placeholder?: string }) => {
  return (
    <header className="top-0 z-50 sticky bg-white shadow-md py-5">
      <div className="relative grid grid-cols-3 container">
        <Link href="/" className="relative flex items-center my-auto h-12">
          <Image
            src="/assets/logo.svg"
            alt=""
            fill
            className="object-contain object-left"
          />
        </Link>

        <SearchBar placeholder={placeholder} />

        <NavBar />
      </div>
    </header>
  );
};

export default Header;
