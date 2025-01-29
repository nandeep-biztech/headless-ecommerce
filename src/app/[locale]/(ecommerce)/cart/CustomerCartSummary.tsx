import React, { useEffect } from "react";
import * as Accordion from "@radix-ui/react-accordion";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import * as RadioGroup from "@radix-ui/react-radio-group";
import { ChevronDownIcon } from "@radix-ui/react-icons";

import { CartSummary } from "headless-ui-components";
import { useAddress } from "@/hooks/useAddress";

const CustomerCartSummary = () => {
  const { countries, fetchCountries, states, fetchStates } = useAddress();

  const handleCountryChange = async (countryId: string) => {
    await fetchStates(countryId);
  };

  useEffect(() => {
    (async () => {
      await fetchCountries();
    })();
  }, [fetchCountries]);

  return (
    <div className="w-full mt-5 xl:mt-0 xl:w-[440px] xl:ps-8">
      <div className="bg-lightbg p-5 rounded-lg">
        <h2 className="text-xl 2xl:text-3xl border-b mb-5 pb-5 font-medium">
          Summary
        </h2>
        <Accordion.Root
          className="w-full"
          type="single"
          defaultValue="item-1"
          collapsible
        >
          <Accordion.Item
            value="item-1"
            className="border-b pb-5 mb-5 overflow-hidden"
          >
            <Accordion.Header>
              <Accordion.Trigger
                title="Estimate Shipping and Tax"
                className="group flex justify-between w-full text-left text-lg lg:text-xl font-medium focus:outline-none"
              >
                <h3>Estimate Shipping and Tax</h3>
                <ChevronDownIcon
                  className="min-w-5 w-5 h-5 transition-transform duration-300 ease-in group-data-[state=open]:rotate-180"
                  aria-hidden
                />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="overflow-hidden data-[state=closed]:animate-slideUp data-[state=open]:animate-slideDown">
              <p className="text-lightgray mb-4 pt-4">
                Enter your destination to get a shipping estimate.
              </p>
              <CartSummary
                countries={countries}
                states={states}
                handleCountryChange={handleCountryChange}
              />
              <div className="mb-4">
                <DropdownMenu.Root modal={false}>
                  <label
                    className="md:text-lg mb-1.5 block font-bold"
                    htmlFor="Country"
                  >
                    Country
                  </label>
                  <DropdownMenu.Trigger className="select-dropdown w-full h-[50px] bg-white">
                    <div className="flex justify-between items-center">
                      <p className="text-lightgray">United States</p>
                      <i className="fa-solid fa-chevron-down text-sm"></i>
                    </div>
                  </DropdownMenu.Trigger>

                  <DropdownMenu.Content
                    className="select-dropdown-content z-[9999] relative w-full bg-white p-1 rounded-md"
                    align="center"
                    sideOffset={2}
                    style={{
                      minWidth: "var(--radix-popper-anchor-width)",
                    }}
                  >
                    <DropdownMenu.Item
                      className="select-dropdown-item"
                      onSelect={() => alert("Profile selected")}
                    >
                      Material Item 1
                    </DropdownMenu.Item>
                    <DropdownMenu.Item
                      className="select-dropdown-item"
                      onSelect={() => alert("Settings selected")}
                    >
                      Material Item 2
                    </DropdownMenu.Item>
                    <DropdownMenu.Item
                      className="select-dropdown-item"
                      onSelect={() => alert("Logout selected")}
                    >
                      Material Item 3
                    </DropdownMenu.Item>
                  </DropdownMenu.Content>
                </DropdownMenu.Root>
              </div>

              <div className="mb-4">
                <label
                  className="md:text-lg mb-1.5 block font-bold"
                  htmlFor="shipping"
                >
                  Free Shipping
                </label>
                <RadioGroup.Root className="flex flex-col gap-2">
                  <RadioGroup.Item
                    value="option1"
                    className="inline-flex items-center cursor-pointer"
                  >
                    <div className="relative w-4 h-4 border-2 rounded-full flex justify-center items-center bg-white">
                      <RadioGroup.Indicator className="absolute w-2 h-2 bg-primary rounded-full" />
                    </div>
                    <span className="md:text-lg ml-2">Free $0.00</span>
                  </RadioGroup.Item>
                </RadioGroup.Root>
              </div>
              <div className="mb-4">
                <label
                  className="md:text-lg mb-1.5 block font-bold"
                  htmlFor="rate"
                >
                  Flat Rate
                </label>
                <RadioGroup.Root className="flex flex-col gap-2">
                  <RadioGroup.Item
                    value="option1"
                    className="inline-flex items-center cursor-pointer"
                  >
                    <div className="relative w-4 h-4 border-2 rounded-full flex justify-center items-center bg-white">
                      <RadioGroup.Indicator className="absolute w-2 h-2 bg-primary rounded-full" />
                    </div>
                    <span className="md:text-lg ml-2"> Fixed $5.00</span>
                  </RadioGroup.Item>
                </RadioGroup.Root>
              </div>
            </Accordion.Content>
          </Accordion.Item>
          <Accordion.Item value="item-2" className="border-b pb-5 mb-5">
            <Accordion.Header>
              <Accordion.Trigger
                title="Apply Discount Code"
                className="group flex justify-between w-full text-left text-lg lg:text-xl font-medium focus:outline-none"
              >
                <h3>Apply Discount Code</h3>
                <ChevronDownIcon
                  className="min-w-5 w-5 h-5 transition-transform duration-300 ease-in group-data-[state=open]:rotate-180"
                  aria-hidden
                />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="overflow-hidden data-[state=closed]:animate-slideUp data-[state=open]:animate-slideDown">
              <p className="text-lightgray mb-4 pt-4">
                Apply Discount content comes here
              </p>
            </Accordion.Content>
          </Accordion.Item>
        </Accordion.Root>
        <div>
          <label className="md:text-lg mb-1.5 block" htmlFor="discount">
            Enter Discount Code
          </label>
          <input
            type="text"
            name="Code"
            placeholder="Enter Discount Code"
            className="w-full h-[50px] rounded-full bg-white border focus:border-primary outline-none px-4 py-2"
          />
          <button
            title="Apply Discount"
            className="w-full md:w-auto mt-4 text-nowrap btn btn-primary uppercase bg-transparent  border-slate-900 *:!text-slate-900 hover:after:bg-slate-900/[0.08] transition-all duration-300 ease-in hover:border-slate-900"
          >
            <span>Apply Discount</span>
          </button>
        </div>
        <div className="bg-white rounded-md my-8 md:my-12">
          <div className="flex *:text-lightgray *:font-medium *:lg:text-lg *:leading-8 *:p-2.5 *:border-b *:last:border-b-0">
            <p className="flex-1 border-r">Subtotal</p>
            <p className="w-28 text-right">$67.50</p>
          </div>
          <div className="flex *:text-lightgray *:font-medium *:lg:text-lg *:leading-8 *:p-2.5 *:border-b *:last:border-b-0">
            <h4 className="flex-1 border-r">Shipping (Flat Rate - Fixed)</h4>
            <h4 className="w-28 text-right">$5.00</h4>
          </div>
          <div className="flex *:text-lightgray *:font-medium *:lg:text-lg *:leading-8 *:p-2.5 *:border-b *:last:border-b-0">
            <p className="flex-1 border-r">Tax</p>
            <p className="w-28 text-right">$3.50</p>
          </div>
          <div className="flex *:text-lightgray *:font-medium *:lg:text-lg *:leading-8 *:p-2.5 *:border-b *:last:border-b-0">
            <p className="flex-1 border-r">Discount</p>
            <p className="w-28 text-right">$0.00</p>
          </div>
          <div className="flex *:font-bold text-lg *:lg:text-xl *:leading-8 *:p-2.5 *:border-b *:last:border-b-0">
            <p className="flex-1 border-r">Order Total</p>
            <p className="w-28 text-right">$75.50</p>
          </div>
        </div>
        <div className="w-full">
          <button
            title="Proceed To checkout"
            className="btn-common btn-primary w-full uppercase"
          >
            <span>Proceed To checkout</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomerCartSummary;
