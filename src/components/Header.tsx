import React from "react";
import { CiMenuBurger } from "react-icons/ci";
import { MdLiveTv } from "react-icons/md";
import { IoMdSearch } from "react-icons/io";
import { CiUser } from "react-icons/ci";
import { CiBellOn } from "react-icons/ci";

const Header = () => {
  console.log("");

  return (
    <div className="h-16 p-5 bg-amber-200 flex items-center shadow-2xl">
      <ul className="w-[100%] flex justify-between">
        <div className="flex items-center gap-24">
          <li>
            <CiMenuBurger className="text-black" fontSize="large" />
          </li>
          <li>
            <MdLiveTv size={50} />
          </li>
        </div>
        <div className="flex items-center">
          <li>
            <div className="flex items-center border-1 rounded-2xl">
              <input type="text" className="border-r-1 pl-3 p-1 outline-none" />
              <IoMdSearch className="ml-3 mr-3" fontSize="large" />
            </div>
          </li>
        </div>
        <div className="flex gap-6 items-center">
          <li>
            <CiBellOn size={30} />
          </li>
          <li>
            <CiUser className="border-1 p-0.5 rounded-3xl" size={40} />
          </li>
        </div>
      </ul>
    </div>
  );
};

export default Header;
