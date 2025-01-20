import React from "react";
import * as Dialog from "@radix-ui/react-dialog";

const MyAccountAddress = () => {
  return (
    <div className="border rounded-lg p-4 lg:p-7">
      <div>
        <div className="border-b mb-4 lg:mb-7 pb-3 lg:pb-5 flex items-center justify-between flex-wrap">
          <h3 className="text-xl lg:text-2xl 2xl:text-3xl font-medium">
            Addresses
          </h3>

          <Dialog.Root>
            <Dialog.Trigger className="text-sm md:text-base text-primary font-bold underline underline-offset-2 uppercase hover:decoration-transparent transition-all duration-300 ease-in focus:outline-0">
              ADD ADDRESS
            </Dialog.Trigger>

            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 bg-black/50 z-[999]" />
              <Dialog.Content className="fixed z-[999] top-1/2 left-1/2 w-[90%] max-w-2xl -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg shadow-md focus:outline-none">
                <div className="flex justify-between items-center border-b px-5 py-4">
                  <Dialog.Title className="text-lg xl:text-2xl font-semibold text-gray-800">
                    Add New Address
                  </Dialog.Title>
                  <Dialog.Close asChild>
                    <button
                      title="Close"
                      aria-label="Close"
                      className=" focus:outline-none"
                    >
                      <i className="text-lightgray fa-solid fa-xmark"></i>
                    </button>
                  </Dialog.Close>
                </div>
                <div>
                  <div className="px-5 py-4 max-h-[calc(100dvh-210px)] scrollbar overflow-y-auto">
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-7">
                      <div>
                        <label
                          className="md:text-lg mb-1.5 block"
                          htmlFor="First Name"
                        >
                          First Name
                        </label>
                        <input
                          type="text"
                          name="First Name"
                          className="w-full h-10 md:h-[50px] rounded-full border focus:border-primary outline-none px-4 py-2"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="px-5 py-4 border-t">
                    <div className="flex justify-end gap-x-2">
                      <button
                        title="Proceed To Checkout"
                        className="btn btn-primary uppercase bg-transparent !px-5 min-h-11 border-primary *:!text-primary hover:after:bg-primary/[0.08]"
                      >
                        <span>CLOSE</span>
                      </button>
                      <button
                        title="Proceed To Checkout"
                        className="btn-common btn-primary transition-all duration-300 ease-in"
                      >
                        <span>SAVE</span>
                      </button>
                    </div>
                  </div>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          <div className="p-5 border rounded-lg">
            <div className="flex justify-between items-center mb-2.5">
              <p className="lg:text-lg 2xl:text-xl font-medium">Jack Jennas</p>
              <div className="flex gap-x-1">
                <p className="text-lightgray bg-lightgray/[0.08] font-semibold border border-lightgray text-[12px] leading-4 px-2.5 py-1 rounded-2xl">
                  Billing
                </p>
              </div>
            </div>
            <p className="text-lightgray xl:text-lg mb-1.5">
              Address: 8424 James Lane South San Francisco, CA 94080
            </p>
            <p className="flex mb-1.5 gap-x-0.5">
              <span className="text-lightgray xl:text-lg">Phone:</span>
              <a
                href="tel:+ 380(0564)53-29-68"
                title="+ 380(0564)53-29-68"
                className="text-lightgray xl:text-lg"
              >
                + 380(0564)53-29-68
              </a>
            </p>
            <div className=" mt-9 flex flex-wrap *:border-r *:pe-2.5 *:me-2.5">
              <button
                title="Edit"
                className="*:text-primary flex items-center group uppercase last:border-r-0"
              >
                <span className="underline underline-offset-2 text-sm md:text-base font-bold group-hover:decoration-transparent transition-all duration-300 ease-in">
                  Edit
                </span>
              </button>
              <button
                title="Delete"
                className="*:text-primary flex items-center group uppercase last:border-r-0"
              >
                <span className="underline underline-offset-2 text-sm md:text-base font-bold group-hover:decoration-transparent transition-all duration-300 ease-in">
                  Delete
                </span>
              </button>
              <button
                title="Delete"
                className="*:text-primary flex items-center group uppercase last:border-r-0 opacity-30 pointer-events-none"
              >
                <span className="underline underline-offset-2 font-bold">
                  SET AS DEFAULT
                </span>
              </button>
            </div>
          </div>
          <div className="p-5 border rounded-lg">
            <div className="flex justify-between items-center mb-2.5">
              <p className="lg:text-lg 2xl:text-xl font-medium">Jack Jennas</p>
              <div className="flex gap-x-1">
                <p className="text-lightgray bg-lightgray/[0.08] font-semibold border border-lightgray text-[12px] leading-4 px-2.5 py-1 rounded-2xl">
                  Billing
                </p>
              </div>
            </div>
            <p className="text-lightgray xl:text-lg mb-1.5">
              Address: 8424 James Lane South San Francisco, CA 94080
            </p>
            <p className="flex mb-1.5 gap-x-0.5">
              <span className="text-lightgray xl:text-lg">Phone:</span>
              <a
                href="tel:+ 380(0564)53-29-68"
                title="+ 380(0564)53-29-68"
                className="text-lightgray xl:text-lg"
              >
                + 380(0564)53-29-68
              </a>
            </p>
            <div className=" mt-9 flex flex-wrap *:border-r *:pe-2.5 *:me-2.5">
              <button
                title="Edit"
                className="*:text-primary flex items-center group uppercase last:border-r-0"
              >
                <span className="underline underline-offset-2 text-sm md:text-base font-bold group-hover:decoration-transparent transition-all duration-300 ease-in">
                  Edit
                </span>
              </button>
              <button
                title="Delete"
                className="*:text-primary flex items-center group uppercase last:border-r-0"
              >
                <span className="underline underline-offset-2 text-sm md:text-base font-bold group-hover:decoration-transparent transition-all duration-300 ease-in">
                  Delete
                </span>
              </button>
              <button
                title="Delete"
                className="*:text-primary flex items-center group uppercase last:border-r-0 opacity-30 pointer-events-none"
              >
                <span className="underline underline-offset-2 font-bold">
                  SET AS DEFAULT
                </span>
              </button>
            </div>
          </div>
          <div className="p-5 border rounded-lg">
            <div className="flex justify-between items-center mb-2.5">
              <p className="lg:text-lg 2xl:text-xl font-medium">Jack Jennas</p>
              <div className="flex gap-x-1">
                <p className="text-lightgray bg-lightgray/[0.08] font-semibold border border-lightgray text-[12px] leading-4 px-2.5 py-1 rounded-2xl">
                  Billing
                </p>
              </div>
            </div>
            <p className="text-lightgray xl:text-lg mb-1.5">
              Address: 8424 James Lane South San Francisco, CA 94080
            </p>
            <p className="flex mb-1.5 gap-x-0.5">
              <span className="text-lightgray xl:text-lg">Phone:</span>
              <a
                href="tel:+ 380(0564)53-29-68"
                title="+ 380(0564)53-29-68"
                className="text-lightgray xl:text-lg"
              >
                + 380(0564)53-29-68
              </a>
            </p>
            <div className=" mt-9 flex flex-wrap *:border-r *:pe-2.5 *:me-2.5">
              <button
                title="Edit"
                className="*:text-primary flex items-center group uppercase last:border-r-0"
              >
                <span className="underline underline-offset-2 text-sm md:text-base font-bold group-hover:decoration-transparent transition-all duration-300 ease-in">
                  Edit
                </span>
              </button>
              <button
                title="Delete"
                className="*:text-primary flex items-center group uppercase last:border-r-0"
              >
                <span className="underline underline-offset-2 text-sm md:text-base font-bold group-hover:decoration-transparent transition-all duration-300 ease-in">
                  Delete
                </span>
              </button>
              <button
                title="Delete"
                className="*:text-primary flex items-center group uppercase last:border-r-0 opacity-30 pointer-events-none"
              >
                <span className="underline underline-offset-2 font-bold">
                  SET AS DEFAULT
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyAccountAddress;
