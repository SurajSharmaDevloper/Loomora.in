import React from "react";

const InputBox = ({ButtonText="Search" , placeholder="Search here..."}) => {
  return (
    <div className=" border border-neutral-300 rounded-lg bg-neutral-100 max-w-[300px] flex justify-between hover:border-neutral-800">
      <input className="px-2 text-sm text-neutral-900 placeholder:text-neutral-800 outline-0 border-0" placeholder={placeholder} />
      <button className="p-2 bg-neutral-800 text-white rounded-r-md text-sm shrink hover:bg-neutral-700 active:bg-neutral-600">{ButtonText}</button>
    </div>
  );
};

export default InputBox;
