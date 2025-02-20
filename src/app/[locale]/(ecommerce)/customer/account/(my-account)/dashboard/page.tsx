"use client";
import React, { useState, useRef } from "react";
import * as Menubar from "@radix-ui/react-menubar";
import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";

const MyAccountDashboard = () => {
  const [imageSrc, setImageSrc] = useState("/images/user.jpg"); // Default image
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setImageSrc(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const openFilePicker = () => {
    fileInputRef.current?.click();
  };
  return (
    <div className="border rounded-lg p-4 lg:p-7">
      <div>
        <h3 className="text-xl lg:text-2xl 2xl:text-3xl font-medium border-b mb-4 lg:mb-7 pb-3 lg:pb-5">
          Dashboard
        </h3>
        <div className="border rounded-lg p-5 mb-7 md:mb-10 xl:mb-12">
          <div className="flex flex-wrap items-center">
            <div className="relative group h-[74px] md:h-[100px] w-[74px] md:w-[100px]">
              <Image
                className="object-cover w-full h-full rounded-full border"
                src={imageSrc}
                title="User Profile"
                alt="User Profile"
                width={100}
                height={100}
              />

              <button
                title="Upload Profile"
                className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 ease-in cursor-pointer"
                onClick={openFilePicker}
              >
                <i className="fa-solid fa-camera text-white"></i>
              </button>
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                className="hidden"
                onChange={handleImageChange}
              />
            </div>
            <div className="w-full mt-3 md:mt-0 md:flex-1 md:ps-3">
              <div className="flex justify-between">
                <p className="text-lg xl:text-xl font-medium">Jack Jennas</p>
                <Menubar.Root className="flex">
                  <Menubar.Menu>
                    <Menubar.Trigger className="">
                      <p className="w-8 h-8 flex items-center justify-center bg-transparent rounded-md hover:bg-lightgray/20 transition-all ease-in duration-300">
                        <i className="fa-solid fa-ellipsis-vertical text-lightgray"></i>
                      </p>
                    </Menubar.Trigger>
                    <Menubar.Portal>
                      <Menubar.Content
                        className="menubar"
                        align="end"
                        side="bottom"
                      >
                        <Menubar.Item className="cursor-pointer hover:bg-lightgray/[.08] leading-7 py-1 px-2 rounded-lg transition-all duration-300 ease-in mb-0.5 last:mb-0 focus-visible:outline-0">
                          Edit
                        </Menubar.Item>
                        <Menubar.Item className="cursor-pointer hover:bg-lightgray/[.08] leading-7 py-1 px-2 rounded-lg transition-all duration-300 ease-in mb-0.5 last:mb-0 focus-visible:outline-0">
                          Delete
                        </Menubar.Item>
                        <Menubar.Item className="cursor-pointer hover:bg-lightgray/[.08] leading-7 py-1 px-2 rounded-lg transition-all duration-300 ease-in mb-0.5 last:mb-0 focus-visible:outline-0">
                          Save
                        </Menubar.Item>
                      </Menubar.Content>
                    </Menubar.Portal>
                  </Menubar.Menu>
                </Menubar.Root>
              </div>
              <a
                href="mailto:jack.jennas@examplemail.com"
                title="jack.jennas@examplemail.com"
                className="md:text-lg text-lightgray block w-fit my-1"
              >
                jack.jennas@examplemail.com
              </a>
              <p className="md:text-lg text-lightgray">Company Administrator</p>
            </div>
          </div>
        </div>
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
                      aria-label="Close"
                      className="lightgray focus:outline-none"
                    >
                      <i className="text-lightgray fa-solid fa-xmark"></i>
                    </button>
                  </Dialog.Close>
                </div>
                <div>
                  <div className="px-5 py-4 max-h-[calc(100dvh-210px)] scrollbar overflow-y-auto">
                    <div className="grid  grid-cols-1 md:grid-cols-2 gap-7">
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
                        title="Close"
                        className="btn btn-primary uppercase bg-transparent !px-5 min-h-9 lg:min-h-11 border-primary *:!text-primary hover:after:bg-primary/[0.08]"
                      >
                        <span>CLOSE</span>
                      </button>
                      <button
                        title="Save"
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
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-7">
          <div className=" p-5 border rounded-lg mb-4">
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

export default MyAccountDashboard;
