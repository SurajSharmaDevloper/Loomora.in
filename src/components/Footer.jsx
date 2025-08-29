import React from "react";
import InputBox from "./InputBox";
import { NavLink } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="flex items-center justify-center gap-10 bg-neutral-900 text-neutral-200 p-8 max-[870px]:flex-col ">
      <div className="flex justify-center items-center flex-col w-[50%] max-[870px]:w-full">
        <div className="w-[85%]">
          <div>
            <h1 className="text-2xl max-[650px]:text-lg font-bold cursor-pointer">
              <NavLink to="/">Loomora.in</NavLink>
            </h1>
            <p className="py-5 w-[80%] text-sm max-[650px]:text-xs text-neutral-400">
              Loomora.in brings you timeless fashion with a modern touch —
              stylish, comfortable, and made to express your unique aura.
            </p>
          </div>
          <div className="">
            <div className="flex justify-between items-center text-neutral-800 bg-neutral-100 rounded-xl max-w-[400px]">
              <input className="min-w-[150px] placeholder:text-neutral-800 px-3 text-xs " type="text" placeholder="Enter your Email" />
              <button className="p-2 bg-neutral-900 border rounded-xl text-neutral-100 text-xs">Contact</button>
            </div>
          </div>
        </div>
      </div>

      <div className="w-[50%] flex justify-center items-center max-[870px]:w-full ">
        <div className="flex justify-around items-start w-full max-[600px]:justify-center max-[600px]:gap-[30px] ">
          <div>
            <h2 className="text-lg font-semibold max-[650px]:text-sm ">
              POPULAR
            </h2>
            <ul className="text-sm max-[650px]:text-xs text-neutral-400 py-1 cursor-pointer">
              <li className="py-1 hover:text-neutral-600">Shoes</li>
              <li className="py-1 hover:text-neutral-600">T-shirt</li>
              <li className="py-1 hover:text-neutral-600">Jackets</li>
              <li className="py-1 hover:text-neutral-600">Accessories</li>
            </ul>
          </div>
          <div>
            <h2 className="text-lg font-semibold max-[650px]:text-sm ">MENU</h2>
            <ul className="text-sm max-[650px]:text-xs text-neutral-400 py-1 cursor-pointer">
              <li className="py-1 hover:text-neutral-600">All categories</li>
              <li className="py-1 hover:text-neutral-600">
                <NavLink to="/giftcard">Gift cards</NavLink>
              </li>
              <li className="py-1 hover:text-neutral-600">
                <NavLink to="/sales">Special sales</NavLink>
              </li>
              <li className="py-1 hover:text-neutral-600">Testonomials</li>
            </ul>
          </div>
          <div>
            <h2 className="text-lg font-semibold max-[650px]:text-sm ">
              OTHER'S
            </h2>
            <ul className="text-sm max-[650px]:text-xs text-neutral-400 py-1 cursor-pointer">
              <li className="py-1 hover:text-neutral-600">
                <NavLink to="/PackageTracking">Tracking Parcel</NavLink>
              </li>
              <li className="py-1 hover:text-neutral-600">FAQ</li>
              <li className="py-1 hover:text-neutral-600">
                <NavLink to="/about">About us</NavLink>
              </li>
              <li className="py-1 hover:text-neutral-600">
                <NavLink to="/contact">Contact us</NavLink>
              </li>
              <li className="py-1 hover:text-neutral-600 break-words">
                Terms & Conditions
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
