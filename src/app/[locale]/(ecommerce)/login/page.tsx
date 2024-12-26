import React from "react";
import * as Checkbox from "@radix-ui/react-checkbox";
import { CheckIcon } from "@radix-ui/react-icons";
import Image from "next/image";

const login = () => {
  return (
    <div>
      <section>
        <div className="container">
          <h2 className="text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] text-center font-medium pb-6 xl:pb-10 pt-[20px] xl:pt-[54px] 2xl:pt-[70px]">
            Customer Login
          </h2>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 *:border *:rounded-lg *:p-4 lg:*:p-7">
            <div>
              <h3 className="text-lg lg:text-2xl 2xl:text-3xl font-medium border-b mb-5 pb-5">
                Registered Customers
              </h3>
              <p className="text-lightgray mb-5">
                If you have an account, sign in with your email address.
              </p>
              <form>
                <div className="mb-4">
                  <label className="md:text-lg mb-1.5 block" htmlFor="Email">
                    Email
                  </label>
                  <input
                    type="email"
                    name="Email"
                    className="w-full h-11 md:h-[50px] rounded-full border focus:border-primary outline-none px-4 py-2"
                  />
                </div>
                <div className="mb-4">
                  <label className="md:text-lg mb-1.5 block" htmlFor="Password">
                    Password
                  </label>
                  <input
                    type="Password"
                    name="Password"
                    className="w-full h-11 md:h-[50px] rounded-full border focus:border-primary outline-none px-4 py-2"
                  />
                </div>
                <div className="flex flex-wrap justify-between items-center mb-9 gap-2">
                  <div className="flex items-center">
                    <Checkbox.Root
                      className="flex size-5 appearance-none border items-center justify-center rounded bg-white outline-none hover:bg-violet3"
                      defaultChecked
                      id="c1"
                      title="Show Password"
                    >
                      <Checkbox.Indicator>
                        <CheckIcon />
                      </Checkbox.Indicator>
                    </Checkbox.Root>
                    <label
                      className="pl-2 leading-none cursor-pointer lg:text-lg"
                      htmlFor="c1"
                    >
                      Show Password
                    </label>
                  </div>
                  <div>
                    <a
                      href="/home"
                      title="Forgot Your Password?"
                      className="text-primary font-medium text-sm md:text-base lg:text-lg underline underline-offset-2 uppercase hover:decoration-transparent transition-all duration-300 ease-in"
                    >
                      Forgot Your Password?
                    </a>
                  </div>
                </div>
                <div>
                  <button
                    title="Proceed To Checkout"
                    className="btn btn-primary  w-full md:w-56 uppercase !px-2 flex justify-center items-center transition-all duration-300 ease-in opacity-50 pointer-events-none"
                  >
                    {/* <span>Sign in</span> */}
                    <svg
                      className="motion-reduce:hidden animate-spin h-5 w-5 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25 text-white stroke-[4]"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                      ></circle>
                      <path
                        className="opacity-75 text-white"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                  </button>
                </div>
                <div className="mt-4">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="border-t border-dashed w-full"></span>
                    <span className="text-[12px] text-lightgray font-bold uppercase">
                      Or
                    </span>
                    <span className="border-t border-dashed w-full"></span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button
                      title="Continue with Facebook"
                      className="btn-common bg-blue-600 border-0 !px-4 flex items-center justify-center"
                    >
                      <i className="fa-brands fa-facebook text-white me-3 text-xl"></i>
                      <span className="text-white xl:text-sm 3xl:text-base">
                        Continue with Facebook
                      </span>
                    </button>
                    <button
                      title="Continue with Google"
                      className="btn-common bg-white border-0 shadow-[0px_0px_3px_0px_rgba(0,0,0,0.08),_0px_2px_3px_0px_rgba(0,0,0,0.17)] !px-4 flex items-center justify-center"
                    >
                      <Image
                        className="me-3"
                        src="/images/icons/google.svg"
                        title="Continue with Google"
                        alt="Continue with Google"
                        width="20"
                        height="20"
                      />
                      <span className="text-lightgray xl:text-sm 3xl:text-base">
                        Continue with Google
                      </span>
                    </button>
                  </div>
                </div>
              </form>
            </div>
            <div className="max-h-[492px]">
              <h4 className="text-lg lg:text-2xl 2xl:text-3xl font-medium border-b mb-5 pb-5">
                New Customers
              </h4>
              <p className="text-lightgray mb-5">
                Creating an account has many benefits: check out faster, keep
                more than one address, track orders and more.
              </p>
              <form>
                <div className="mt-9">
                  <button
                    title="Proceed To Checkout"
                    className="btn btn-primary w-full md:w-56 uppercase !px-2 flex justify-center items-center transition-all duration-300 ease-in"
                  >
                    <span>create an account</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default login;
