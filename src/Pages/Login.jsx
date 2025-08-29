import React, { useState } from "react";
import { RiEyeCloseLine } from "react-icons/ri";
import { BsEye } from "react-icons/bs";
import { FcGoogle } from "react-icons/fc";
import { FaFacebookF } from "react-icons/fa";


const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <section className=" min-h-[calc(100dvh-(348.8px))] max-h-[100dvh] bg-neutral-50 grid place-content-center p-5">
      <div className="shadow-lg rounded-2xl bg-neutral-50 py-6 min-w-[300px]">
        <div className="text-center flex flex-col items-center min-w-[300px]">
          <div className="text-3xl text-neutral-900 max-[420px]:w-[300px] max-[300px]:w-[190px] max-[420px]:text-center font-semibold pb-5">
            <h1 className="max-[400px]:text-2xl">Login</h1>
          </div>
          <form className="flex flex-col justify-center items-center gap-5 max-[420px]:w-[300px] max-[300px]:w-[190px]">
            <input
              className="w-[400px] p-2 bg-neutral-100 border rounded-xl border-neutral-500 outline-0 placeholder:text-neutral-700 max-[420px]:w-[300px] max-[300px]:w-[190px] "
              required
              autoComplete="off"
              type="text"
              name="Name"
              placeholder="Username or E-mail"
            />
            <div className="w-[400px] flex justify-between items-center bg-neutral-100 border rounded-xl border-neutral-500 max-[420px]:w-[300px] max-[300px]:w-[190px] ">
              <input
                className="p-2 outline-0 placeholder:text-neutral-700 max-[420px]:w-[320px] rounded-xl max-[300px]:w-[190px]"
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
                 {showPassword ? <BsEye size={20} /> : <RiEyeCloseLine size={20} />}
              </button>
            </div>
            <div className="flex w-[400px] max-[420px]:w-[300px] max-[300px]:w-[190px] text-center justify-between text-sm text-blue-900">
              <button className="w-[190px] gap-2 flex items-center justify-center rounded-xl px-2 py-2 border-2 text-blue-600 border-blue-600 max-[420px]:w-[135px]"><FcGoogle /> Google</button>
              <button className="w-[190px] gap-2 flex items-center justify-center rounded-xl px-2 py-2 bg-blue-900 text-neutral-100 max-[420px]:w-[135px]"><FaFacebookF /> Facebook</button>
            </div>

            <input
              type="Submit"
              className="w-[400px] p-3 bg-neutral-900 border-2 rounded-xl border-neutral-100 text-neutral-100  outline-0 hover:bg-neutral-800 active:bg-neutral-700 max-[420px]:w-[300px] [300px]:w-[190px]"
            />
            <div className="flex w-[400px] text-center max-[400px]:flex-col justify-between text-sm text-blue-900 max-[420px]:w-[300px] max-[300px]:w-[190px]">
              <p className="underline">Forget password</p>
              <p className="underline">Create new Account</p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Login;
