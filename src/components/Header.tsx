"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";

const Header = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isNavbarOpen, setIsNavbarOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isMegaMenuSubCategory, setMegaMenuSubCategory] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const handleScroll = () => {
    if (window.innerWidth > 1280) {
      setScrolled(window.scrollY > 180);
    } else {
      setScrolled(window.scrollY > 100);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };
  return (
    <header>
      <div className="bg-[linear-gradient(90deg,_#FF5B23_1.5%,_#EE3B67_29%,_#BB468F_53%,_#775397_100%)] p-1.5">
        <div className="container relative">
          <p className="text-white text-center pe-5">
            Free Super Saver Shipping for Orders over{" "}
            <span className="font-bold text-white">$99.00</span>
          </p>
          <button className="absolute right-5 top-0">
            <i className="fa fa-close text-sm text-white"></i>
          </button>
        </div>
      </div>
      <div
        className={`top-header bg-white ${
          scrolled
            ? "z-[999] fixed top-0 left-0 right-0 animate-[fadeInDown_0.48s_both] shadow-[0_0_17px_-1px_rgba(133,_133,_133,_0.30)]"
            : ""
        }`}
      >
        <div className="container mx-auto">
          <div className="top-header-content flex flex-wrap justify-between py-4 md:py-[22px]">
            <div className="w-full flex flex-wrap justify-between items-center">
              <div className="flex items-center gap-x-2">
                <div
                  className="Hamburger Icon me-2 text-xl xl:hidden"
                  onClick={() => setIsNavbarOpen((prev) => !prev)}
                >
                  <i className="fa-solid fa-bars"></i>
                </div>
                <div className="logo">
                  <a title="Ecommerce BYI" href="/home">
                    <h1>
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
                    </h1>
                  </a>
                </div>
              </div>
              <div
                className={`search-box-wrapper relative lg:flex-1 lg:ms-20 w-full flex-shrink-0 order-1 mt-3 lg:mt-0 lg:order-none ${
                  scrolled ? "hidden lg:block" : ""
                }`}
              >
                <input
                  type="text"
                  name="fullName"
                  placeholder="Search for Product..."
                  className="w-full h-12 rounded-full border border-black focus:border-primary outline-none pe-4 pl-11 py-2"
                />
                <i className="fas fa-search absolute top-4 left-5 text-primary"></i>
              </div>
              <div className="hidden xl:block px-14 3xl:ps-20 3xl:pe-28">
                <div className="flex flex-wrap items-center">
                  <div className="icon w-12 aspect-square rounded-full border flex items-center justify-center">
                    <Image
                      src="/images/icons/help.svg"
                      title="24/7 Support"
                      alt="24/7 Support"
                      width="24"
                      height="24"
                    />
                  </div>
                  <div className="pl-2">
                    <p className="text-lightgray text-sm leading-6">
                      Help is here
                    </p>
                    <a
                      href="tel:+1600 123 456 789"
                      title="+1600 123 456 789"
                      className="text-base font-semibold leading-7 block"
                    >
                      +1600 123 456 789
                    </a>
                  </div>
                </div>
              </div>
              <div className="flex items-center">
                <div className="hidden xl:flex items-center gap-x-4 *:pe-4 *:border-r">
                  <div className="relative group">
                    <a
                      href="/home"
                      className="flex items-center text-lightgray group duration-300 ease-in hover:text-primary"
                      title="Quick Links"
                    >
                      <Image
                        src="/images/icons/store.svg"
                        title="Store"
                        alt="Store"
                        width="24"
                        height="24"
                      />
                      <i className="fa fa-chevron-down ml-2 text-[12px]"></i>
                    </a>
                    <ul className="dropdown-submenu ">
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
                  <div className="relative group">
                    <a
                      href="/home"
                      className="flex items-center group"
                      title="English"
                    >
                      <Image
                        src="/images/english-flag.svg"
                        alt="English"
                        title="English"
                        className="rounded-sm h-6"
                        width="24"
                        height="24"
                      />
                      <i className="fa fa-chevron-down ml-2 text-[12px]"></i>
                    </a>
                    <ul className="dropdown-submenu ">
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
                  <div className="relative group">
                    <a
                      href="/home"
                      className="flex items-center  group duration-300 ease-in hover:text-primary"
                      title="USD"
                    >
                      USD{" "}
                      <i className="fa fa-chevron-down ml-2 text-[12px]"></i>
                    </a>
                    <ul className="dropdown-submenu ">
                      <li>
                        <a href="/home" title="Item Name">
                          USD
                        </a>
                      </li>
                      <li>
                        <a href="/home" title="Canadian Dollar">
                          Canadian Dollar
                        </a>
                      </li>
                      <li>
                        <a href="/home" title="Australian Dollar">
                          Australian Dollar
                        </a>
                      </li>
                      <li>
                        <a href="/home" title="EURO">
                          EURO
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="flex items-center ps-8 gap-x-4 md:gap-x-6">
                  <div className="relative group">
                    <a
                      href="/home"
                      className="flex items-center justify-end duration-300 ease-in hover:text-primary"
                      title="My Account"
                    >
                      <p className="flex items-center justify-center">
                        <Image
                          src="/images/icons/user.svg"
                          width="19"
                          height="19"
                          alt="Savan"
                          title="Savan"
                          className="min-w-[18px] sm:min-w-4"
                        />
                      </p>
                      <span className="hidden">Hi, Savan</span>
                    </a>
                    <ul className="dropdown-submenu ">
                      <li>
                        <a href="/home" title="Account Information">
                          Account Information
                        </a>
                      </li>
                      <li>
                        <a href="/home" title="Address">
                          Address
                        </a>
                      </li>
                      <li>
                        <a href="/home" title="My Order">
                          My Order
                        </a>
                      </li>
                      <li>
                        <a href="/home" title="My Wishlist">
                          My Wishlist
                        </a>
                      </li>
                      <li>
                        <a href="/home" title="Review">
                          Review
                        </a>
                      </li>
                      <li>
                        <a href="/home" title="Sign Out">
                          Sign Out
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div className="relative">
                    <a href="/home" title="Wishlist">
                      <Image
                        src="/images/icons/wishlist.svg"
                        width="24"
                        height="24"
                        alt="Wishlist items"
                        title="Wishlist items"
                        className="min-w-6"
                      />
                      <span className="absolute -top-2 -right-2 inline-flex justify-center items-center rounded-xl text-[11px] text-white h-4 min-w-4 text-nowrap text-center bg-error">
                        1
                      </span>
                    </a>
                  </div>
                  <div className="relative flex">
                    <button title="Cart" onClick={() => setIsDrawerOpen(true)}>
                      <Image
                        src="/images/icons/cart.svg"
                        width="24"
                        height="24"
                        alt="Cart items"
                        title="Cart Items"
                        className="min-w-6"
                      />
                      <span className="absolute -top-1.5 -right-2 inline-flex justify-center items-center rounded-xl text-[11px] text-white h-4 min-w-4 text-nowrap text-center bg-error">
                        1
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`navbar fixed transform ${
          isNavbarOpen ? "translate-x-0" : "-translate-x-full"
        } 
          w-80 top-0 bottom-0 bg-white z-[999] xl:z-[99] transition-all duration-300 ease-in 
          overflow-y-auto xl:overflow-y-visible xl:relative xl:top-auto xl:bottom-auto xl:transform-none xl:w-full`}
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
          <ul className="flex flex-wrap gap-x-12 border-t border-b *:xl:text-lg *:border-b relative flex-col xl:flex-row *:xl:border-b-0">
            <li className="group/product flex items-center flex-wrap justify-between">
              <a
                href="/home"
                title="Banners"
                className={`block peer py-4 xl:group-hover/product:text-primary text-nowrap ${
                  isDropdownOpen ? "text-primary" : ""
                }`}
              >
                Banners
              </a>
              <i
                className={`fa fa-chevron-down ml-2 cursor-pointer text-[12px] xl:group-hover/product:text-primary ${
                  isDropdownOpen ? "rotate-0 text-primary" : "-rotate-90"
                } 
                    xl:rotate-0 peer-hover:text-primary transition-all duration-300 ease-in`}
                onClick={() => setIsDropdownOpen((prev) => !prev)}
              ></i>
              <div
                className={`w-full ${
                  isDropdownOpen ? "block" : "hidden"
                } xl:block relative mb-3 xl:mt-0 xl:w-auto xl:absolute xl:invisible xl:opacity-0 xl:pointer-events-none bg-white z-10 xl:shadow-2xl xl:left-0 xl:top-14 transition-all duration-300 ease-in xl:group-hover/product:visible xl:group-hover/product:opacity-100 xl:group-hover/product:pointer-events-auto`}
              >
                <div className="flex flex-wrap xl:px-10 xl:py-10 2xl:px-20">
                  <div className="grid grid-cols-1 xl:grid-cols-3 3xl:grid-cols-4 gap-8 xl:flex-1 xl:pe-7 xl:max-h-[330px] xl:overflow-y-auto scrollbar">
                    <div>
                      <div className="mb-2 xl:mb-4 p-3 xl:p-6 relative rounded-lg bg-graybg cursor-pointer group overflow-hidden transition duration-100 ease-in hover:bg-zinc-200">
                        <div className="h-36 xl:h-[200px]">
                          <Image
                            className="object-contain text-center w-full h-full transition duration-500 ease-in group-hover:scale-110"
                            src="/images/product-1.png"
                            title="Nike Mens Court Vision Lo Sneakers"
                            alt="Nike Mens Court Vision Lo Sneakers"
                            width="200"
                            height="200"
                          />
                        </div>
                        <button
                          title="Shop Now"
                          className="btn-common btn-primary !absolute bottom-4 xl:bottom-0 left-1/2 -translate-x-1/2 text-nowrap transition-all duration-300 ease-in xl:opacity-0 xl:group-hover:bottom-4 xl:group-hover:opacity-100"
                        >
                          <span>Shop Now</span>{" "}
                          <i className="fa-solid fa-plus ms-1 text-sm"></i>
                        </button>
                        <div className="absolute top-3 right-3 xl:right-0 xl:opacity-0 transition-all duration-300 ease-in xl:group-hover:right-3 xl:group-hover:opacity-100 group/wishlist">
                          <button
                            title="Add to wishlist"
                            className="w-10 h-10 flex items-center justify-center border rounded-full bg-white transition-all duration-300 ease-in hover:border-primary group"
                          >
                            <i className="fa-regular fa-heart transition-all duration-300 ease-in group-hover/wishlist:text-primary"></i>
                          </button>
                        </div>
                      </div>
                      <div className="product-details text-center">
                        <a
                          href="/detail"
                          className="title text-base lg:text-lg 4xl:text-xl lg:leading-8 font-medium mb-1 truncate block"
                          title="Nike Mens Court Vision Lo Sneakers"
                        >
                          Nike Mens Court Vision Lo Sneakers
                        </a>
                        <p className="price">
                          <span className="text-sm xl:text-base text-lightgray me-2 line-through">
                            $ 100.00
                          </span>
                          <span className="text-base 4xl:text-lg font-bold">
                            $ 80.00
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="w-full xl:w-[300px] 3xl:w-[360px] xl:ps-2 mt-8 my-2 xl:mt-0 xl:my-0">
                    <a
                      href="/home"
                      title="Product Offer"
                      className="flex justify-end flex-col relative h-[325px] overflow-hidden group"
                    >
                      <div className="rounded p-5">
                        <p className="text-slate-900 xl:text-xl font-bold mb-3">
                          Matte Visiting Cards
                        </p>
                        <button
                          title="Shop Now"
                          className="btn-white !px-4 !py-2 !min-h-9 xl:!min-h-11 !leading-4"
                        >
                          <span>Shop Now</span>
                          <i className="fa-solid fa-chevron-right text-[12px] lg:text-sm ms-2"></i>
                        </button>
                      </div>
                      <Image
                        className="absolute top-0 bottom-0 h-full object-cover -z-10 transition-all duration-500 ease-in-out group-hover:scale-[1.15]"
                        alt="Product Offer"
                        title="Product Offer"
                        width="360"
                        height="348"
                        src="/images/megamenu-ad-3.jpg"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </li>
            <li className="group/megamenu flex items-center flex-wrap justify-between">
              <a
                href="/home"
                title="Stands & Displays"
                className={`peer block py-4 xl:group-hover/megamenu:text-primary text-nowrap ${
                  isMegaMenuOpen ? "text-primary" : ""
                }`}
              >
                Stands & Displays
              </a>
              <i
                className={`fa fa-chevron-down ml-2 cursor-pointer text-[12px] p-1.5 -mr-1.5 xl:p-0 xl:mr-0 xl:group-hover/megamenu:text-primary ${
                  isMegaMenuOpen ? "rotate-0 text-primary" : "-rotate-90"
                } 
                    xl:rotate-0 peer-hover:text-primary transition-all duration-300 ease-in`}
                onClick={() => setIsMegaMenuOpen((prev) => !prev)}
              ></i>
              {/* Mega menu Start  */}
              <div
                className={`w-full ${
                  isMegaMenuOpen ? "block" : "hidden"
                } relative xl:block
              xl:w-auto xl:absolute xl:invisible xl:opacity-0 xl:pointer-events-none 
              bg-white z-10 xl:px-10 3xl:px-20 xl:shadow-2xl 
              xl:left-0 xl:right-0 xl:top-14 transition-all duration-300 ease-in 
              xl:group-hover/megamenu:visible xl:group-hover/megamenu:opacity-100 
              xl:group-hover/megamenu:pointer-events-auto`}
              >
                <ul className="xl:h-[500px] xl:w-[250px] 3xl:w-[300px] 4xl:w-[400px] xl:bg-lightbg relative">
                  {/* Sub Categories Item Loop */}
                  <li className="group/item ps-4 mb-1 xl:mb-0 xl:ps-0 sub-categories">
                    <div className="relative -mt-2 xl:mt-0">
                      <a
                        href="/home"
                        title="Banners"
                        className={`flex justify-between items-center peer py-2 xl:p-3 xl:border-b transition-all duration-300 ease-in xl:group-hover/item:text-primary ${
                          isMegaMenuSubCategory ? "text-primary" : ""
                        }`}
                      >
                        Banners{" "}
                      </a>
                      <i
                        className={`fa fa-chevron-down text-[12px] ${
                          isMegaMenuSubCategory
                            ? "rotate-0 text-primary"
                            : "-rotate-90"
                        } absolute p-2 xl:p-0 -right-1.5 xl:right-3 top-1.5 xl:top-5 transition-all duration-300 ease-in xl:group-hover/item:text-primary`}
                        onClick={() => setMegaMenuSubCategory((prev) => !prev)}
                      ></i>
                    </div>
                    <ul
                      className={`w-full ${
                        isMegaMenuSubCategory ? "block" : "hidden"
                      } hidden mb-4 xl:mb-0 xl:absolute xl:left-full xl:w-full xl:top-0 xl:py-10  `}
                    >
                      <li className="bg-white mt-2 ps-4 xl:mt-0 gap-y-2 xl:gap-y-0  flex-shrink-0 xl:ps-7 3xl:ps-14 xl:w-[calc(1200px-(250px+40px+300px+80px))] 1400:w-[calc(1320px-(250px+40px+300px+80px))] 3xl:w-[calc(1500px-(300px+40px+350px+160px))] 4xl:w-[calc(1800px-(440px+40px+400px+160px))]">
                        <div className="scrollbar xl:max-h-[430px] overflow-y-auto">
                          <div className="columns-1 xl:columns-2 break-inside-avoid-column	*:break-inside-avoid-column *:mb-5 xl:*:mb-8">
                            <div>
                              <a
                                href="/home"
                                className=" xl:text-xl mb-2 xl:mb-5 block"
                              >
                                Standard Papers
                              </a>
                              <div className="*:text-sm xl:*:text-lg *:mb-3 *:block *:text-lightgray">
                                <a href="/home" title="Glossy Visiting Cards">
                                  Glossy Visiting Cards
                                </a>
                                <a href="/home" title="Glossy Visiting Cards">
                                  Glossy Visiting Cards
                                </a>
                                <a href="/home" title="Glossy Visiting Cards">
                                  Glossy Visiting Cards
                                </a>
                                <a href="/home" title="Glossy Visiting Cards">
                                  Glossy Visiting Cards
                                </a>
                              </div>
                            </div>
                            <div>
                              <a
                                href="/home"
                                className="xl:text-xl mb-2 xl:mb-5 block"
                              >
                                Standard Papers
                              </a>
                              <div className="*:text-sm xl:*:text-lg *:mb-3 *:block *:text-lightgray">
                                <a href="/home" title="Glossy Visiting Cards">
                                  Glossy Visiting Cards
                                </a>
                              </div>
                            </div>
                            <div>
                              <a
                                href="/home"
                                className="xl:text-xl mb-2 xl:mb-5 block"
                              >
                                Standard Papers
                              </a>
                              <div className="*:text-sm xl:*:text-lg *:mb-3 *:block *:text-lightgray">
                                <a href="/home" title="Glossy Visiting Cards">
                                  Glossy Visiting Cards
                                </a>
                                <a href="/home" title="Glossy Visiting Cards">
                                  Glossy Visiting Cards
                                </a>
                              </div>
                            </div>
                            <div>
                              <a
                                href="/home"
                                className="xl:text-xl mb-2 xl:mb-5 block"
                              >
                                Standard Papers
                              </a>
                              <div className="*:text-sm xl:*:text-lg *:mb-3 *:block *:text-lightgray">
                                <a href="/home" title="Glossy Visiting Cards">
                                  Glossy Visiting Cards
                                </a>
                                <a href="/home" title="Glossy Visiting Cards">
                                  Glossy Visiting Cards
                                </a>
                                <a href="/home" title="Glossy Visiting Cards">
                                  Glossy Visiting Cards
                                </a>
                              </div>
                            </div>
                            <div>
                              <a
                                href="/home"
                                className="xl:text-xl mb-2 xl:mb-5 block"
                              >
                                Standard Papers
                              </a>
                              <div className="*:text-sm xl:*:text-lg *:mb-3 *:block *:text-lightgray">
                                <a href="/home" title="Glossy Visiting Cards">
                                  Glossy Visiting Cards
                                </a>
                                <a href="/home" title="Glossy Visiting Cards">
                                  Glossy Visiting Cards
                                </a>
                              </div>
                            </div>
                            <div>
                              <a
                                href="/home"
                                className="xl:text-xl mb-2 xl:mb-5 block"
                              >
                                Standard Papers
                              </a>
                              <div className="*:text-sm xl:*:text-lg *:mb-3 *:block *:text-lightgray">
                                <a href="/home" title="Glossy Visiting Cards">
                                  Glossy Visiting Cards
                                </a>
                                <a href="/home" title="Glossy Visiting Cards">
                                  Glossy Visiting Cards
                                </a>
                                <a href="/home" title="Glossy Visiting Cards">
                                  Glossy Visiting Cards
                                </a>
                                <a href="/home" title="Glossy Visiting Cards">
                                  Glossy Visiting Cards
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                      <div className="*:xl:w-[300px] *:3xl:w-[350px] *:4xl:w-[440px] xl:ps-2  flex flex-col gap-y-4">
                        <div>
                          <a
                            href="/home"
                            title="Product Offer"
                            className="flex justify-center flex-col relative h-52 overflow-hidden group"
                          >
                            <div className="flex xl:justify-end rounded p-5">
                              <div className="xl:max-w-40">
                                <p className="text-[12px] uppercase">
                                  special offer ON
                                </p>
                                <p className="text-white xl:text-xl font-bold mb-5">
                                  Matte Visiting Cards
                                </p>

                                <button
                                  title="Shop Now"
                                  className="btn-white !px-4 !py-2 !min-h-9 xl:!min-h-11 !leading-4"
                                >
                                  <span>Shop Now</span>
                                  <i className="fa-solid fa-chevron-right text-[12px] lg:text-sm ms-2"></i>
                                </button>
                              </div>
                            </div>
                            <Image
                              className="absolute top-0 bottom-0 h-full object-cover -z-10 transition-all duration-500 ease-in-out group-hover:scale-[1.15]"
                              alt="Product Offer"
                              title="Product Offer"
                              width="440"
                              height="213"
                              src="/images/megamenu-ad-1.jpg"
                            />
                          </a>
                        </div>
                        <div>
                          <a
                            href="/home"
                            title="Product Offer"
                            className="flex justify-center flex-col relative h-52 overflow-hidden group"
                          >
                            <div className="flex rounded p-5">
                              <div className="xl:max-w-40">
                                <p className="text-primary text-[12px] mb-1 uppercase">
                                  special offer ON
                                </p>
                                <p className="text-slate-900 xl:text-xl font-bold mb-5">
                                  Matte Visiting Cards
                                </p>

                                <button
                                  title="Shop Now"
                                  className="btn-white !px-4 !py-2 !min-h-9 xl:!min-h-11 !leading-4"
                                >
                                  <span>Shop Now</span>
                                  <i className="fa-solid fa-chevron-right text-[12px] lg:text-sm ms-2"></i>
                                </button>
                              </div>
                            </div>
                            <Image
                              className="absolute top-0 bottom-0 h-full object-cover -z-10 transition-all duration-500 ease-in-out group-hover:scale-[1.15]"
                              alt="Product Offer"
                              title="Product Offer"
                              width="440"
                              height="213"
                              src="/images/megamenu-ad-2.jpg"
                            />
                          </a>
                        </div>
                      </div>
                    </ul>
                  </li>
                </ul>
              </div>
            </li>
            <li className="flex items-center flex-wrap">
              <a
                href="/home"
                title="Table Covers & Displays"
                className="peer block py-4 text-nowrap"
              >
                Table Covers & Displays
              </a>
            </li>
            <li className="flex items-center flex-wrap">
              <a
                href="/home"
                title="Custom Flags"
                className="peer block py-4 text-nowrap"
              >
                Custom Flags
              </a>
            </li>
            <li className="group/menu flex items-center flex-wrap justify-between">
              <a
                href="/home"
                title="Banners"
                className={`block peer py-4 xl:group-hover/menu:text-primary text-nowrap ${
                  isDropdownOpen ? "text-primary" : ""
                }`}
              >
                Signs & Decals
              </a>
              <i
                className={`fa fa-chevron-down ml-2 cursor-pointer text-[12px] xl:group-hover/menu:text-primary ${
                  isDropdownOpen ? "rotate-0 text-primary" : "-rotate-90"
                } 
                    xl:rotate-0 peer-hover:text-primary transition-all duration-300 ease-in`}
                onClick={() => setIsDropdownOpen((prev) => !prev)}
              ></i>
              <div
                className={`w-full ${
                  isDropdownOpen ? "block" : "hidden"
                } xl:block relative mb-3 xl:mt-0 xl:absolute xl:invisible xl:opacity-0 xl:pointer-events-none bg-white z-10 xl:shadow-2xl xl:left-0 xl:top-14 transition-all duration-300 ease-in xl:group-hover/menu:visible xl:group-hover/menu:opacity-100 xl:group-hover/menu:pointer-events-auto`}
              >
                <div className="flex flex-wrap xl:px-10 xl:py-10 2xl:px-20">
                  <div className="scrollbar xl:max-h-[330px] overflow-y-auto xl:flex-1 xl:pe-7 ps-4 xl:ps-0">
                    <div className="columns-1 xl:columns-3 3xl:columns-4 break-inside-avoid-column	*:break-inside-avoid-column *:mb-5 xl:*:mb-8">
                      <div>
                        <a
                          href="/home"
                          className=" xl:text-xl mb-2 xl:mb-5 block"
                        >
                          Standard Papers
                        </a>
                        <div className="*:text-sm xl:*:text-lg *:mb-3 *:block *:text-lightgray">
                          <a href="/home" title="Glossy Visiting Cards">
                            Glossy Visiting Cards
                          </a>
                          <a href="/home" title="Glossy Visiting Cards">
                            Glossy Visiting Cards
                          </a>
                          <a href="/home" title="Glossy Visiting Cards">
                            Glossy Visiting Cards
                          </a>
                          <a href="/home" title="Glossy Visiting Cards">
                            Glossy Visiting Cards
                          </a>
                        </div>
                      </div>
                      <div>
                        <a
                          href="/home"
                          className="xl:text-xl mb-2 xl:mb-5 block"
                        >
                          Standard Papers
                        </a>
                        <div className="*:text-sm xl:*:text-lg *:mb-3 *:block *:text-lightgray">
                          <a href="/home" title="Glossy Visiting Cards">
                            Glossy Visiting Cards
                          </a>
                        </div>
                      </div>
                      <div>
                        <a
                          href="/home"
                          className="xl:text-xl mb-2 xl:mb-5 block"
                        >
                          Standard Papers
                        </a>
                        <div className="*:text-sm xl:*:text-lg *:mb-3 *:block *:text-lightgray">
                          <a href="/home" title="Glossy Visiting Cards">
                            Glossy Visiting Cards
                          </a>
                          <a href="/home" title="Glossy Visiting Cards">
                            Glossy Visiting Cards
                          </a>
                        </div>
                      </div>
                      <div>
                        <a
                          href="/home"
                          className="xl:text-xl mb-2 xl:mb-5 block"
                        >
                          Standard Papers
                        </a>
                        <div className="*:text-sm xl:*:text-lg *:mb-3 *:block *:text-lightgray">
                          <a href="/home" title="Glossy Visiting Cards">
                            Glossy Visiting Cards
                          </a>
                          <a href="/home" title="Glossy Visiting Cards">
                            Glossy Visiting Cards
                          </a>
                          <a href="/home" title="Glossy Visiting Cards">
                            Glossy Visiting Cards
                          </a>
                        </div>
                      </div>
                      <div>
                        <a
                          href="/home"
                          className="xl:text-xl mb-2 xl:mb-5 block"
                        >
                          Standard Papers
                        </a>
                        <div className="*:text-sm xl:*:text-lg *:mb-3 *:block *:text-lightgray">
                          <a href="/home" title="Glossy Visiting Cards">
                            Glossy Visiting Cards
                          </a>
                          <a href="/home" title="Glossy Visiting Cards">
                            Glossy Visiting Cards
                          </a>
                        </div>
                      </div>
                      <div>
                        <a
                          href="/home"
                          className="xl:text-xl mb-2 xl:mb-5 block"
                        >
                          Standard Papers
                        </a>
                        <div className="*:text-sm xl:*:text-lg *:mb-3 *:block *:text-lightgray">
                          <a href="/home" title="Glossy Visiting Cards">
                            Glossy Visiting Cards
                          </a>
                          <a href="/home" title="Glossy Visiting Cards">
                            Glossy Visiting Cards
                          </a>
                          <a href="/home" title="Glossy Visiting Cards">
                            Glossy Visiting Cards
                          </a>
                          <a href="/home" title="Glossy Visiting Cards">
                            Glossy Visiting Cards
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="w-full xl:w-[300px] 3xl:w-[360px] xl:ps-2 my-2 xl:my-0">
                    <a
                      href="/home"
                      title="Product Offer"
                      className="flex justify-end flex-col relative h-[270px] xl:h-[325px] overflow-hidden group"
                    >
                      <div className="rounded p-5">
                        <p className="text-slate-900 xl:text-xl font-bold mb-3">
                          Matte Visiting Cards
                        </p>
                        <button
                          title="Shop Now"
                          className="btn-white !px-4 !py-2 !min-h-9 xl:!min-h-11 !leading-4"
                        >
                          <span>Shop Now</span>
                          <i className="fa-solid fa-chevron-right text-[12px] lg:text-sm ms-2"></i>
                        </button>
                      </div>
                      <Image
                        className="absolute top-0 bottom-0 h-full object-cover -z-10 transition-all duration-500 ease-in-out group-hover:scale-[1.15]"
                        alt="Product Offer"
                        title="Product Offer"
                        width="360"
                        height="348"
                        src="/images/megamenu-ad-3.jpg"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </li>
          </ul>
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
      {isNavbarOpen && (
        <div className="fixed inset-0 bg-black z-[998] transition-opacity duration-300 ease-in-out opacity-60"></div>
      )}
    </header>
  );
};

export default Header;
