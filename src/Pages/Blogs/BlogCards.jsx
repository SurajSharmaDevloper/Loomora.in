import React from "react";
import Blog1 from "./BlogsAssets/Blog1.png";
import { TransparentButton } from "../../components/Button";
import { NavLink } from "react-router-dom";

const BlogCards = ({ImagesUrl, Heading, Para, }) => {
  return (
      <NavLink>
        <div className="w-full p-8">
          <div className="w-full flex gap-[20px] max-[835px]:gap-0 max-[835px]:flex-col">
            <div className="rounded-2xl border min-w-[415.5px]  border-neutral-500 shrink max-[835px]:w-full max-[835px]:min-w-[215.5px]  max-[835px]:rounded-b-none ">
              <img
                className="shadow rounded-2xl overflow-y-hidden-hidden w-full border-neutral-400 max-[835px]:rounded-b-none "
                src={ImagesUrl ==null ? Blog1 : ImagesUrl}
                alt="Profile Images..."
              />
            </div>
            <div className=" p-2 max-[835px]:py-5 bg-neutral-100 border border-neutral-200 flex justify-around items-start flex-col shadow-xl rounded-2xl max-[835px]:border-t-0 max-[835px]:rounded-t-none">
              <div>
                <h1 className="text-3xl font-semibold text-neutral-900  px-5 max-[1048px]:text-xl">
                  {Heading ==null?"How to combine your daily outfit to looks fresh and cool.":Heading}
                </h1>
              </div>
              <div className="text-md py-1 px-5 text-neutral-800 max-[1048px]:text-xs ">
                <p>
                   {Para ==null?"Maybe you don’t need to buy new clothes to have nice, cool, fresh looking outfit everyday. Maybe what you need is to combine your clothes collections. Mix and match is the key.":Para}
                  
                </p>
              </div>
              <div className="px-5 max-[835px]:mt-4">
                <TransparentButton>Read more</TransparentButton>
              </div>
            </div>
          </div>
        </div>
      </NavLink>
  );
};

export default BlogCards;
