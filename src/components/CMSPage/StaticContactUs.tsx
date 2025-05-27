"use client";

import Link from "next/link";
import React from "react";

const StaticContactUs = () => {
  return (
    <div>
      <section className="">
        <div className="container container-small">
          <h1 className="text-center text-xl md:text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium mb-4 md:mb-7">
            Contact Us
          </h1>
          <div className="w-full grayscale">
            <iframe
              className="w-full h-72 lg:h-[400px]"
              height="400"
              loading="lazy"
              allowFullScreen
              title="Biztech Location Map"
              src="https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=Biztech&zoom=10&maptype=roadmap"
            ></iframe>
          </div>
          <div className="flex flex-col-reverse lg:flex-row flex-wrap items-start">
            <div className="w-full lg:w-[445px] border lg:border-t-primary lg:border-t-[6px] rounded-lg px-4 md:px-8 py-8 md:py-14 mt-8 lg:-mt-10 z-10 bg-white">
              <p className="text-lightgray md:text-lg mb-4 md:mb-8">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem
                ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
              <div className="mb-4 md:mb-8">
                <p className="text-lightgray mb-1.5">Call Anytime</p>
                <Link
                  href="tel:+1600 123 456 789"
                  title="+1600 123 456 789"
                  className="font-medium text-lg lg:text-xl block w-fit"
                >
                  +1600 123 456 789
                </Link>
              </div>
              <div className="mb-4 md:mb-8">
                <p className="text-lightgray mb-1.5">Send Email</p>
                <Link
                  href="mailto:info@printxpand.com"
                  title="info@printxpand.com"
                  className="font-medium text-lg lg:text-xl block w-fit"
                >
                  info@printxpand.com
                </Link>
              </div>
              <div className="mb-4 md:mb-8">
                <p className="text-lightgray mb-1.5">Address</p>
                <address className="not-italic font-medium text-lg lg:text-xl block">
                  5609 E Sprague Ave, Spokane Valley, WA 99212, USA Valley, WA
                  99212, USA
                </address>
              </div>
              <div className="mt-4 md:mt-8 border-t pt-4 md:pt-8">
                <div className="flex gap-x-2">
                  <Link
                    href="/home"
                    title="Facebook"
                    className="w-7 h-7 rounded-full bg-slate-900 flex items-center justify-center hover:bg-blue-600"
                  >
                    <i className="fa-brands fa-facebook-f text-white text-[12px]"></i>
                  </Link>
                  <Link
                    href="/home"
                    title="Twitter"
                    className="w-7 h-7 rounded-full bg-slate-900 flex items-center justify-center hover:bg-sky-500"
                  >
                    <i className="fa-brands fa-twitter text-white text-[12px]"></i>
                  </Link>
                  <Link
                    href="/home"
                    title="Linkedin"
                    className="w-7 h-7 rounded-full bg-slate-900 flex items-center justify-center hover:bg-sky-600"
                  >
                    <i className="fa-brands fa-linkedin-in text-white text-sm"></i>
                  </Link>
                </div>
              </div>
            </div>
            <div className="w-full lg:flex-1 lg:ps-8">
              <h3 className="text-lg lg:text-2xl 2xl:text-3xl font-medium border-b mb-5 py-5">
                Get In Touch with Us
              </h3>
              <form className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                <div className="col-span-2 md:col-span-1">
                  <label className="md:text-lg mb-1.5 block" htmlFor="name">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    className="w-full h-10 md:h-[50px] rounded-full border focus:border-primary outline-none px-4 py-2"
                  />
                </div>
                <div className="col-span-2 md:col-span-1">
                  <label className="md:text-lg mb-1.5 block" htmlFor="email">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    className="w-full h-10 md:h-[50px] rounded-full border focus:border-primary outline-none px-4 py-2"
                  />
                </div>
                <div className="col-span-2">
                  <label className="md:text-lg mb-1.5 block" htmlFor="phone">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    id="phone"
                    className="w-full h-10 md:h-[50px] rounded-full border focus:border-primary outline-none px-4 py-2"
                  />
                </div>
                <div className="col-span-2 ">
                  <label className="md:text-lg mb-1.5 block" htmlFor="message">
                    Message
                  </label>
                  <textarea
                    name="message"
                    id="message"
                    rows={5}
                    className="w-full rounded-2xl border focus:border-primary outline-none px-4 py-2"
                  ></textarea>
                </div>
                <div className="col-span-2">
                  <button
                    type="submit"
                    title="Send Message"
                    className="btn btn-primary w-full md:w-56 uppercase !px-2 flex justify-center items-center transition-all duration-300 ease-in"
                  >
                    <span>Send Message</span>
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

export default StaticContactUs;
