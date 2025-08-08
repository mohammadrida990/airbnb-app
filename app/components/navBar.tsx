import { Globe, MenuIcon, UserCircleIcon } from "lucide-react";
import React from "react";

const NavBar = () => {
  return (
    <div className="flex justify-end items-center space-x-4 text-gray-500">
      <p className="hidden md:inline cursor-pointer">bEcome a host</p>

      <Globe className="w-8 h-8 cursor-pointer" />

      <div className="flex space-x-2 p-2 border-2 rounded-full">
        <MenuIcon className="w-8 h-8" />
        <UserCircleIcon className="w-8 h-8" />
      </div>
    </div>
  );
};

export default NavBar;
