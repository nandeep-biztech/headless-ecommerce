import Image from "next/image";
import Link from "next/link";

const StaticFooter = () => {
  return (
    <footer className="bg-slate-800 mt-[40px] xl:mt-[54px] 2xl:mt-[70px]">
      <div className="py-14 2xl:py-[70px]">
        <div className="container">
          <div className="flex flex-wrap justify-between lg:gap-y-3">
            <div className="w-full md:w-1/2 4xl:w-[320px]">
              <div className="mb-8 md:mb-0">
                <div className="logo">
                  <Link title="Ecommerce BYI" href="/home">
                    <Image
                      src="/images/logo/logo-white.svg"
                      width="172"
                      height="47"
                      alt="BYI Ecommerce"
                      title="BYI Ecommerce"
                    />
                  </Link>
                </div>
                <div className="4xl:max-w-64 flex flex-col">
                  <address className="text-white not-italic">
                    5609 E Sprague Ave, Spokane Valley, WA 99212, USA
                  </address>
                  <h6>
                    <Link
                      href="tel:+1834 123 456 789"
                      title="+1834 123 456 789"
                      className="text-[28px] leading-9 my-2 font-bold text-primary block w-fit"
                    >
                      +1834 123 456 789
                    </Link>
                  </h6>
                  <Link
                    href="mailto:support@example.com"
                    title="support@example.com"
                    className="text-white block w-fit"
                  >
                    support@example.com
                  </Link>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap w-full md:-order-1 4xl:w-[calc(100%-720px)] 4xl:order-none">
              <div className="flex flex-wrap flex-1 *:w-full *:md:w-1/2 *:lg:w-1/4">
                <div className="mb-8 4xl:mb-0">
                  <h5 className="text-xl font-medium mb-5 md:mb-8 text-white">
                    Category
                  </h5>
                  <div className="*:text-white *:mb-3 *:block *:w-fit">
                    <Link href="/home" title="Flags">
                      Flags
                    </Link>
                    <Link href="/home" title="Step and Repeat Displays">
                      Step and Repeat Displays
                    </Link>
                    <Link href="/home" title="Banners">
                      Banners
                    </Link>
                    <Link href="/home" title="Canopies">
                      Canopies
                    </Link>
                    <Link href="/home" title="Table Covers and Throws">
                      Table Covers and Throws
                    </Link>
                  </div>
                </div>
                <div className="mb-8 4xl:mb-0">
                  <h5 className="text-xl font-medium mb-5 md:mb-8 text-white">
                    Information
                  </h5>
                  <div className="*:text-white *:mb-3 *:block *:w-fit">
                    <Link href="/home" title="Order Tracking">
                      Order Tracking
                    </Link>
                    <Link href="/home" title="International Shipping">
                      International Shipping
                    </Link>
                    <Link href="/home" title="Customer Reviews">
                      Customer Reviews
                    </Link>
                    <Link href="/home" title="Special Offers">
                      Special Offers
                    </Link>
                    <Link href="/home" title="Sitemap">
                      Sitemap
                    </Link>
                    <Link href="/home" title="Blog">
                      Blog
                    </Link>
                    <Link href="/home" title="Safety Signs & Banners">
                      Safety Signs & Banners
                    </Link>
                  </div>
                </div>
                <div className="mb-8 4xl:mb-0">
                  <h5 className="text-xl font-medium mb-5 md:mb-8 text-white">
                    Customer Service
                  </h5>
                  <div className="*:text-white *:mb-3 *:block *:w-fit">
                    <Link href="/home" title="About Us">
                      About Us
                    </Link>
                    <Link href="/home" title="Contact us">
                      Contact us
                    </Link>
                    <Link href="/home" title="Privacy Policy">
                      Privacy Policy
                    </Link>
                    <Link href="/home" title="Terms of Use">
                      Terms of Use
                    </Link>
                    <Link href="/home" title="Privacy Policy">
                      Privacy Policy
                    </Link>
                    <Link href="/home" title="Affiliate Program">
                      Affiliate Program
                    </Link>
                    <Link href="/home" title="Areas of Service">
                      Areas of Service
                    </Link>
                  </div>
                </div>
                <div className="mb-8 4xl:mb-0">
                  <h5 className="text-xl font-medium mb-5 md:mb-8 text-white">
                    Help Station
                  </h5>
                  <div className="*:text-white *:mb-3 *:block *:w-fit">
                    <Link href="/home" title="FAQs">
                      FAQs
                    </Link>
                    <Link href="/home" title="Return Policy">
                      Return Policy
                    </Link>
                    <Link href="/home" title="Free Design Proofs">
                      Free Design Proofs
                    </Link>
                    <Link href="/home" title="Shipping">
                      Shipping
                    </Link>
                    <Link href="/home" title="Sample Kit">
                      Sample Kit
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full md:w-1/2 4xl:w-[400px] relative after:hidden 4xl:after:block after:absolute after:-top-[70px]  after:-bottom-[70px] after:-left-12 after:w-[1px] after:bg-slate-700">
              <h5 className="text-xl font-medium mb-7 text-white">
                Subscribe Our Newsletter
              </h5>
              <p className="mb-3 text-white max-w-[345px]">
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Minus,
                suscipit.
              </p>
              <div className="relative w-full">
                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter your Email"
                  className="w-full h-10 md:h-[50px] rounded-full border border-transparent focus:border-primary outline-none pe-40 pl-5 py-2"
                />
                <button
                  title="Subscibe"
                  className="btn-primary !absolute right-0 uppercase white-border !min-h-10 md:!min-h-[50px] after:hidden hover:opacity-50 transition-all duration-300 ease-in"
                >
                  <span className="!text-white">Subscribe</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-700 py-6 2xl:py-9">
        <div className="container">
          <div className="flex flex-wrap items-center">
            <div className="w-1/2 lg:w-1/3">
              <div className="flex gap-x-2">
                <Link
                  href="/home"
                  title="Facebook"
                  className="w-7 h-7 rounded-full bg-slate-600 flex items-center justify-center hover:bg-blue-600"
                >
                  <em className="fa-brands fa-facebook-f text-white text-[12px]">
                    <span className="hidden">Facebook</span>
                  </em>
                </Link>
                <Link
                  href="/home"
                  title="Twitter"
                  className="w-7 h-7 rounded-full bg-slate-600 flex items-center justify-center hover:bg-sky-500"
                >
                  <em className="fa-brands fa-twitter text-white text-[12px]">
                    <span className="hidden">Twitter</span>
                  </em>
                </Link>
                <Link
                  href="/home"
                  title="Linkedin"
                  className="w-7 h-7 rounded-full bg-slate-600 flex items-center justify-center hover:bg-sky-600"
                >
                  <em className="fa-brands fa-linkedin-in text-white text-sm">
                    <span className="hidden">Linkedin</span>
                  </em>
                </Link>
              </div>
            </div>
            <div className="w-1/2 flex justify-end lg:w-1/3 lg:justify-center">
              <Image
                src="/images/payment.png"
                alt="Payment Options"
                title="Payment Options"
                width="217"
                height="30"
              />
            </div>
            <div className="w-full mt-4 lg:w-1/3 lg:mt-0">
              <p className="text-white text-center lg:text-right">
                © 2024 BYI. All Rights Reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default StaticFooter;
