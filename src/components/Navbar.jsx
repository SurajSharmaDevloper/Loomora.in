import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { MdFavoriteBorder } from "react-icons/md";
import { TfiPackage } from "react-icons/tfi";
import { IoCartOutline } from "react-icons/io5";
import InputBox from "./InputBox";
import { CgProfile } from "react-icons/cg";
import { IoMdMenu } from "react-icons/io";
import { FaAngleDoubleLeft, FaSlack } from "react-icons/fa";
import { IoSearch } from "react-icons/io5";
import { CiMenuKebab } from "react-icons/ci";
import { MdArrowLeft } from "react-icons/md";

const Navbar = () => {
  const [Toggle, setToggle] = useState(false);

  const [showSearch, setShowSearch] = useState(false);

  const [headerDrop, setHeaderDrop] = useState(false);

  const closeToggle = () => {
    setToggle(false);
  };
   const closeSearch = () => {
    setShowSearch(false);
  };
  const closeHeader = () => {
    setHeaderDrop(false);
  };

  return (
    <header className="sticky top-0 z-99">
      <div className="w-full flex justify-between py-2 px-5  bg-neutral-900">
        <div className="flex justify-center items-center gap-5 rounded-lg">
          <div className="relative w-full lg:max-w-sm rounded-lg">
            <select className=" p-1 bg-neutral-900 text-neutral-200 text-sm  outline-none">
              <option>English</option>
              <option>हिंदी</option>
              <option>More...</option>
            </select>
          </div>

          <div className="relative w-full lg:max-w-sm">
            <select className=" p-1 bg-neutral-900 text-neutral-200 text-sm  outline-none">
              <option>Dollars</option>
              <option>Rupess</option>
              <option>yen</option>
              <option>More...</option>
            </select>
          </div>
        </div>

        <div className="flex justify-center items-center gap-8 text-sm  max-[700px]:hidden">
          <NavLink
            to="/PackageTracking"
            className="text-white hover:text-neutral-400"
          >
            Track Order
          </NavLink>
          <NavLink to="/giftcard" className="text-white hover:text-neutral-400">
            Gift Card
          </NavLink>
          <NavLink
            to="/order"
            className="flex justify-center items-center gap-2 text-white hover:text-neutral-400"
          >
            <TfiPackage />
            Orders
          </NavLink>
          <NavLink
            to="/Whislist"
            className="flex justify-center items-center gap-2 text-neutral-200 hover:text-neutral-400"
          >
            <MdFavoriteBorder />
            Whislist
          </NavLink>
        </div>
        <div className="relative hidden max-[700px]:flex justify-center items-center gap-5 ">

          <button className="border-0 outline-0 text-neutral-200 text-xl hover:text-neutral-700 hidden max-[500px]:block ">
              <CgProfile />
            </button>

          <button
            onClick={() => {
              setHeaderDrop(!headerDrop) ,setShowSearch(false) , setToggle(false);
            }}
            className=" text-xl text-white "
          >
            <CiMenuKebab />
          </button>


          {headerDrop && (
            <div className="absolute w-[150px] top-[36.800px] right-0 bg-neutral-900 border border-neutral-700 p-1 rounded-lg">
              <ul className="cursor-pointer">
                <li className="p-1 group text-sm border-b border-b-neutral-700">
                  <NavLink
                    to="/PackageTracking"
                    className="text-white gap-2 flex items-center hover:text-neutral-400"
                  >
                    <MdArrowLeft className="group-hover:rotate-180" />
                    Track Order 
                  </NavLink>
                </li>
                <li className="p-1 group text-sm border-b border-b-neutral-500">
                  <NavLink
                    to="/giftcard"
                    className="text-white gap-2 flex items-center hover:text-neutral-400"
                  >
                    <MdArrowLeft className="group-hover:rotate-180" />
                    Gift Card
                  </NavLink>
                </li>

                <li className="p-1 group text-sm border-b border-b-neutral-500">
                  <NavLink
                    to="/order"
                    className="flex text-sm items-center gap-2 text-white hover:text-neutral-400"
                  >
                    <MdArrowLeft className="group-hover:rotate-180" />
                  Orders
                  </NavLink>
                </li>
                <li className="p-1 group text-sm order-b-neutral-500">
                  <NavLink
                    to="/Whislist"
                    className="flex items-center gap-2 text-white hover:text-neutral-400"
                  >
                    <MdArrowLeft className="group-hover:rotate-180" />
                    
                    Whislist
                  </NavLink>
                </li>
                <li>
                  
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>

      <nav className="w-full h-[64px] flex justify-between items-center px-5 border-b border-b-neutral-500 bg-neutral-100 max-[1100px]:">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-neutral-800 max-[500px]:text-xl">
              <NavLink to="/">Loomora.in</NavLink>
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-10">
          <div className="max-[750px]:hidden">
            <InputBox />
          </div>

          {showSearch && (
            <div className="fixed top-[106.400px] left-0 w-full bg-neutral-100 border border-neutral-500 flex justify-center items-center p-5">
              <div className="w-[85%] flex justify-center items-center">
                <InputBox />
              </div>
            </div>
          )}

          <div className="flex justify-center items-center text-sm gap-5 max-[1100px]:hidden cursor-pointer">
            <NavLink to="/mens" className="hover:text-neutral-600">
              Men's
            </NavLink>
            <NavLink to="/womens" className="hover:text-neutral-600">
              Women's
            </NavLink>
            <NavLink to="/About" className="hover:text-neutral-600">
              About
            </NavLink>
            <NavLink to="/Contact" className="hover:text-neutral-600">
              Blogs
            </NavLink>
            <NavLink to="/sales" className="hover:text-neutral-600">
              Sales
            </NavLink>
          </div>
          <div className="flex items-center justify-center gap-5 cursor-pointer">
            <button
              onClick={() => {
                setShowSearch(!showSearch) , setHeaderDrop(false) , setToggle(false)
              }}
              className="border-0 hidden outline-0 text-2xl  hover:text-neutral-700 max-[750px]:block max-[500px]:xl"
            >
              <IoSearch />
            </button>

            <NavLink
              to="/cart"
              className="flex justify-center text-2xl items-center gap-1.5 hover:text-neutral-700 "
            >
              <IoCartOutline />
            </NavLink>
            <button className="border-0 outline-0 text-2xl hover:text-neutral-700 max-[500px]:hidden">
              <CgProfile />
            </button>
            <button
              onClick={() => {
                setToggle(!Toggle)  ,setHeaderDrop(false) ,setShowSearch(false);
              }}
              className="border-0 outline-0 text-2xl hover:text-neutral-700 hidden max-[1100px]:block"
            >
              <IoMdMenu />
            </button>
          </div>
        </div>
      </nav>
      {Toggle && (
        <div className="fixed top-[106.400px] left-0 w-full bg-neutral-100 border border-neutral-500">
          <div className="w-full p-5 flex justify-center items-center">
            <ul className="w-[90%] flex flex-col cursor-pointer">
              <li className="group hover:bg-neutral-200 rounded-lg flex justify-items-start items-center">
                <NavLink
                  to="/mens"
                  className="hover:text-neutral-700 text-lg font-semibold p-3  flex items-center gap-2 group is-hover"
                >
                  <FaAngleDoubleLeft className="group-hover:rotate-y-180 font-thin" />
                  Men's Fashion{" "}
                </NavLink>
              </li>
              <li className="group hover:bg-neutral-200 rounded-lg flex justify-items-start items-center">
                <NavLink
                  to="/womens"
                  className="hover:text-neutral-700 text-lg font-semibold p-3  flex items-center gap-2"
                >
                  <FaAngleDoubleLeft className="group-hover:rotate-y-180 font-thin" />
                  Women's Fashion{" "}
                </NavLink>
              </li>
              <li className="group hover:bg-neutral-200 rounded-lg flex justify-items-start items-center">
                <NavLink
                  to="/About"
                  className="hover:text-neutral-700 text-lg font-semibold p-3  flex items-center gap-2"
                >
                  <FaAngleDoubleLeft className="group-hover:rotate-y-180 font-thin" />
                  About{" "}
                </NavLink>
              </li>
              <li className="group hover:bg-neutral-200 rounded-lg flex justify-items-start items-center">
                <NavLink
                  to="/Contact"
                  className="hover:text-neutral-700 text-lg font-semibold p-3  flex items-center gap-2 "
                >
                  <FaAngleDoubleLeft className="group-hover:rotate-y-180 font-thin" />
                  Blogs{" "}
                </NavLink>
              </li>

              <li className="group hover:bg-neutral-200 rounded-lg flex justify-items-start items-center">
                <NavLink
                  to="/sales"
                  className="hover:text-neutral-700 text-lg font-semibold p-3  flex items-center gap-2"
                >
                  <FaAngleDoubleLeft className="group-hover:rotate-y-180 font-thin" />
                  Sales{" "}
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
