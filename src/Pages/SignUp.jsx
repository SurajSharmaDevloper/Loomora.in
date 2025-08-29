import React, { useState } from "react";
import { RiEyeCloseLine } from "react-icons/ri";
import { BsEye } from "react-icons/bs";
import { FaFacebookF } from "react-icons/fa";
import Google from "./Assets/Google.png"

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <section className=" min-h-[calc(100dvh-(348.8px))] bg-neutral-50 max-h-[100dvh] flex justify-center items-center px-0 py-10 max-[420px]:py-0">
      <div className=" bg-neutral-50 min-w-[300px] py-5">
        <div className="p-0 min-w-[300px] ">
          <div className="text-3xl  text-neutral-900 font-semibold pb-5 max-[420px]:text-2xl max-[420px]:text-center max-[420px]:w-[300px]">
            <h1>Create New Account</h1>
          </div>
          <form className="flex flex-col justify-center items-center gap-5">
            <div className="flex w-[400px] justify-between items-center max-[420px]:flex-col max-[420px]:gap-5 max-[420px]:w-[300px] max-[300px]:w-[200px] ">
              <input
                className="w-[190px] p-2 bg-neutral-100 border rounded-xl border-neutral-500 outline-0 placeholder:text-neutral-700 max-[420px]:w-[300px] max-[300px]:w-[200px] "
                required
                autoComplete="off"
                type="text"
                name="Name"
                placeholder="First name"
              />
              <input
                className="w-[190px] p-2 bg-neutral-100 border rounded-xl border-neutral-500 outline-0 placeholder:text-neutral-700 max-[420px]:w-[300px] max-[300px]:w-[200px] "
                required
                autoComplete="off"
                type="text"
                name="Name"
                placeholder="Last name"
              />
            </div>

            <div className="w-[400px] max-[420px]:w-[300px] max-[300px]:w-[200px] flex justify-between items-center bg-neutral-100 border rounded-xl border-neutral-500">
              <input
                className="p-2 outline-0 placeholder:text-neutral-700 max-[420px]:w-[300px] rounded-xl [300px]:w-[200px]"
                required
                autoComplete="off"
                type={showPassword ? "text" : "password"}
                name="E-mail"
                placeholder="password"
              />
              <button
                type="button"
                onClick={togglePassword}
                className="px-3 py-3 bg-neutral-900 rounded-r-xl hover:bg-neutral-800 active:bg-neutral-700 flex items-center justify-between text-neutral-100"
              >
                {showPassword ? (
                  <BsEye size={20} />
                ) : (
                  <RiEyeCloseLine size={20} />
                )}
              </button>
            </div>

            <div className="w-[400px] max-[420px]:w-[300px] max-[300px]:w-[200px] flex justify-between items-center bg-neutral-100 border rounded-xl border-neutral-500">
              <input
                className="p-2 outline-0 placeholder:text-neutral-700 max-[420px]:w-[300px] rounded-xl [300px]:w-[200px]"
                required
                autoComplete="off"
                type={showPassword ? "text" : "password"}
                name="E-mail"
                placeholder="Confirm password"
              />
              <button
                type="button"
                onClick={togglePassword}
                className="px-3 py-3 bg-neutral-900 rounded-r-xl hover:bg-neutral-800 active:bg-neutral-700 flex items-center justify-between text-neutral-100"
              >
                {showPassword ? (
                  <BsEye size={20} />
                ) : (
                  <RiEyeCloseLine size={20} />
                )}
              </button>
            </div>
            <div className="w-[400px] flex flex-col max-[420px]:w-[300px] max-[300px]:w-[200px]">
              <button className="flex justify-center items-center gap-5 mb-5 bg-neutral-100 border-2 border-blue-600  w-[400px] p-2 text-blue-600 rounded-xl max-[420px]:w-[300px] max-[300px]:w-[200px]"><img className="w-[24px]" src={Google} alt="" /> Continue with Google</button>
               <button className="flex justify-center items-center gap-5 bg-blue-900 w-[400px] p-2 text-neutral-100 rounded-xl max-[420px]:w-[300px] max-[300px]:w-[200px]"><FaFacebookF /> Continue with facebook</button>
            </div>

            <input
              type="Submit"
              className="w-[400px] p-3 bg-neutral-900 border-2 rounded-xl border-neutral-100 text-neutral-100  outline-0 hover:bg-neutral-800 active:bg-neutral-700 max-[420px]:w-[300px] [300px]:w-[200px]"
            />
            <div className="flex w-[400px] justify-center text-sm text-blue-900 max-[420px]:w-[300px] max-[300px]:w-[200px]">
              <p className="underline">Already have account</p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default SignUp;
