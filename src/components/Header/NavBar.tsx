import { WidgetAPI } from "headless-api-wrapper-types";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";
const MegaMenu = dynamic(() => import("../MegaMenu/MegaMenu"), {
  ssr: false,
});

interface Props {
  isNavbarOpen: boolean;
  setIsNavbarOpen: (isNavbarOpen: boolean) => void;
  megaMenuData: WidgetAPI.MegaMenuResponse;
}

const NavBar = ({ isNavbarOpen, setIsNavbarOpen, megaMenuData }: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleDropdown = () => setIsOpen(!isOpen);
  return (
    <div
      className={`navbar fixed transform ${
        isNavbarOpen ? "translate-x-0" : "-translate-x-full"
      } w-80 top-0 bottom-0 bg-white z-[999] xl:z-[99] transition-all duration-300 ease-in overflow-y-auto xl:overflow-y-visible xl:relative xl:top-auto xl:bottom-auto xl:transform-none xl:w-full`}
    >
      <div className="container">
        <div className="xl:hidden flex justify-between items-center py-3">
          <a title="Ecommerce BYI" href="/home">
            <Image
              src="/images/logo/logo.svg"
              width="176"
              height="48"
              alt="BYI Ecommerce"
              title="BYI Ecommerce"
              className="max-w-32 md:max-w-44"
              priority
              fetchPriority="high"
            />
          </a>
          <button title="Close Navbar" onClick={() => setIsNavbarOpen(false)}>
            <i className="fa fa-close text-xl"></i>
          </button>
        </div>
        {/* Mega Menu STARTS */}
        <MegaMenu megaMenuData={megaMenuData?.data ?? []} />
        {/* Mega Menu ENDS */}
        <div className="xl:hidden py-4 border-b">
          <p className="text-lightgray mb-1">Help is here</p>
          <div className="flex gap-x-2">
            <Image
              src="/images/icons/help.svg"
              title="24/7 Support"
              alt="24/7 Support"
              width="16"
              height="16"
            />
            <a
              href="tel:+1600 123 456 789"
              title="+1600 123 456 789"
              className="text-sm font-semibold leading-7 block"
            >
              +1600 123 456 789
            </a>
          </div>
        </div>
        <div className="xl:hidden *:py-4 *:border-b">
          <div className="relative">
            <button
              className={`w-full flex justify-between items-center duration-300 ease-in ${
                isOpen ? "text-primary" : ""
              }`}
              title="Quick Links"
              onClick={toggleDropdown}
            >
              English{" "}
              <i
                className={`fa fa-chevron-down ml-2 text-[12px] -rotate-90 ${
                  isOpen ? "text-primary rotate-0" : ""
                }`}
              ></i>
            </button>
            <ul
              className={`dropdown-submenu ${
                isOpen ? "block" : "hidden"
              } !relative !opacity-100 !top-0 !bg-none !shadow-none !visible`}
            >
              <li>
                <a
                  href="/home"
                  title="English"
                  className="!flex items-center gap-x-3"
                >
                  <Image
                    src="/images/english-flag.svg"
                    alt="English"
                    title="English"
                    width="20"
                    height="20"
                    className="rounded-sm"
                  />
                  <span>English</span>
                </a>
              </li>
              <li>
                <a
                  href="/home"
                  title="French"
                  className="!flex items-center gap-x-3"
                >
                  <Image
                    src="/images/french-flag.svg"
                    alt="French"
                    title="French"
                    width="20"
                    height="20"
                    className="rounded-sm"
                  />
                  <span>French</span>
                </a>
              </li>
              <li>
                <a
                  href="/home"
                  title="Chinese"
                  className="!flex items-center gap-x-3"
                >
                  <Image
                    src="/images/chinese-flag.svg"
                    alt="Chinese"
                    title="Chinese"
                    width="20"
                    height="20"
                    className="rounded-sm"
                  />
                  <span>Chinese</span>
                </a>
              </li>
              <li>
                <a
                  href="/home"
                  title="Vietnamese"
                  className="!flex items-center gap-x-3"
                >
                  <Image
                    src="/images/vietnamese-flag.svg"
                    alt="Vietnamese"
                    title="Vietnamese"
                    width="20"
                    height="20"
                    className="rounded-sm"
                  />
                  <span>Vietnamese</span>
                </a>
              </li>
              <li>
                <a
                  href="/home"
                  title="Arabic"
                  className="!flex items-center gap-x-3"
                >
                  <Image
                    src="/images/arabic-flag.svg"
                    title="Arabic"
                    alt="Arabic"
                    width="20"
                    height="20"
                    className="rounded-sm"
                  />
                  <span>Arabic</span>
                </a>
              </li>
            </ul>
          </div>
          <div className="relative">
            <button
              className={`w-full flex justify-between items-center duration-300 ease-in ${
                isOpen ? "text-primary" : ""
              }`}
              title="Quick Links"
              onClick={toggleDropdown}
            >
              USD{" "}
              <i
                className={`fa fa-chevron-down ml-2 text-[12px] -rotate-90 ${
                  isOpen ? "text-primary rotate-0" : ""
                }`}
              ></i>
            </button>
            <ul
              className={`dropdown-submenu ${
                isOpen ? "block" : "hidden"
              } !relative !opacity-100 !top-0 !bg-none !shadow-none !visible`}
            >
              <li>
                <a href="/home" title="Item Name">
                  Item 1
                </a>
              </li>
              <li>
                <a href="/home" title="Item Name">
                  Item 2
                </a>
              </li>
              <li>
                <a href="/home" title="Item Name">
                  Item 3
                </a>
              </li>
              <li>
                <a href="/home" title="Item Name">
                  Item 4
                </a>
              </li>
            </ul>
          </div>
          <div className="relative">
            <button
              className={`w-full flex justify-between items-center duration-300 ease-in ${
                isOpen ? "text-primary" : ""
              }`}
              title="Quick Links"
              onClick={toggleDropdown}
            >
              Store{" "}
              <i
                className={`fa fa-chevron-down ml-2 text-[12px] -rotate-90 ${
                  isOpen ? "text-primary rotate-0" : ""
                }`}
              ></i>
            </button>
            <ul
              className={`dropdown-submenu ${
                isOpen ? "block" : "hidden"
              } !relative !opacity-100 !top-0 !bg-none !shadow-none !visible`}
            >
              <li>
                <a href="/home" title="Theme 1">
                  Theme 1
                </a>
              </li>
              <li>
                <a href="/home" title="Theme 1">
                  Theme 2
                </a>
              </li>
              <li>
                <a href="/home" title="Theme 1">
                  Theme 3
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
