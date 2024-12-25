import React from "react";
import * as Checkbox from "@radix-ui/react-checkbox";
import { CheckIcon } from "@radix-ui/react-icons";

const register = () => {
  return (
    <div>
      <section>
        <div className="container">
          <h2 className="text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] text-center font-medium pb-6 xl:pb-10 pt-[20px] xl:pt-[54px] 2xl:pt-[70px]">
            Create New Account
          </h2>
          <div className="*:border *:rounded-lg *:p-4 lg:*:p-7">
            <div className="w-full max-w-[680px] mx-auto">
              <h3 className="text-lg lg:text-2xl 2xl:text-3xl font-medium border-b mb-5 pb-5">
                New Customers
              </h3>
              <p className="text-lightgray mb-5">
                If you have an account, sign in with your email address.
              </p>
              <form>
                <div className="mb-4">
                  <label
                    className="md:text-lg mb-1.5 block"
                    htmlFor="FirstName"
                  >
                    First Name
                  </label>
                  <input
                    type="text"
                    name="FirstName"
                    className="w-full h-11 md:h-[50px] rounded-full border focus:border-primary outline-none px-4 py-2"
                  />
                </div>
                <div className="mb-4">
                  <label className="md:text-lg mb-1.5 block" htmlFor="LastName">
                    Last Name
                  </label>
                  <input
                    type="text"
                    name="LastName"
                    className="w-full h-11 md:h-[50px] rounded-full border focus:border-primary outline-none px-4 py-2"
                  />
                </div>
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
                <div className="mb-4">
                  <label
                    className="md:text-lg mb-1.5 block"
                    htmlFor="ConfirmPassword"
                  >
                    Confirm Password
                  </label>
                  <input
                    type="Password"
                    name="Confirm Password"
                    className="w-full h-11 md:h-[50px] rounded-full border focus:border-primary outline-none px-4 py-2"
                  />
                </div>
                <div className="flex items-center mb-9">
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
                  <button
                    title="Proceed To Checkout"
                    className="btn btn-primary  w-full md:w-56 uppercase !px-2 flex justify-center items-center transition-all duration-300 ease-in"
                  >
                    <span>Create An Account</span>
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

export default register;
