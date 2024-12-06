import Image from "next/image";

const Footer = () => {
  return (
    <footer className="bg-slate-800 mt-[40px] xl:mt-[54px] 2xl:mt-[70px]">
      <div className="py-14 2xl:py-[70px]">
        <div className="container">
          <div className="flex flex-wrap justify-between lg:gap-y-3">
            <div className="w-full md:w-1/2 4xl:w-[320px]">
              <div className="mb-8 md:mb-0">
                <div className="logo">
                  <a title="Ecommerce BYI" href="/home">
                    <Image
                      src="/images/logo/logo-white.svg"
                      width="172"
                      height="47"
                      alt="BYI Ecommerce"
                      title="BYI Ecommerce"
                    />
                  </a>
                </div>
                <div className="4xl:max-w-64 flex flex-col">
                  <address className="text-white not-italic mt-8">
                    5609 E Sprague Ave, Spokane Valley, WA 99212, USA
                  </address>
                  <h6>
                    <a
                      href="tel:+1834 123 456 789"
                      title="+1834 123 456 789"
                      className="text-[28px] leading-9 my-2 font-bold text-primary block w-fit"
                    >
                      +1834 123 456 789
                    </a>
                  </h6>
                  <a
                    href="mailto:support@example.com"
                    title="support@example.com"
                    className="text-white block w-fit"
                  >
                    support@example.com
                  </a>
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
                    <a href="/home" title="Flags">
                      Flags
                    </a>
                    <a href="/home" title="Step and Repeat Displays">
                      Step and Repeat Displays
                    </a>
                    <a href="/home" title="Banners">
                      Banners
                    </a>
                    <a href="/home" title="Canopies">
                      Canopies
                    </a>
                    <a href="/home" title="Table Covers and Throws">
                      Table Covers and Throws
                    </a>
                  </div>
                </div>
                <div className="mb-8 4xl:mb-0">
                  <h5 className="text-xl font-medium mb-5 md:mb-8 text-white">
                    Information
                  </h5>
                  <div className="*:text-white *:mb-3 *:block *:w-fit">
                    <a href="/home" title="Order Tracking">
                      Order Tracking
                    </a>
                    <a href="/home" title="International Shipping">
                      International Shipping
                    </a>
                    <a href="/home" title="Customer Reviews">
                      Customer Reviews
                    </a>
                    <a href="/home" title="Special Offers">
                      Special Offers
                    </a>
                    <a href="/home" title="Sitemap">
                      Sitemap
                    </a>
                    <a href="/home" title="Blog">
                      Blog
                    </a>
                    <a href="/home" title="Safety Signs & Banners">
                      Safety Signs & Banners
                    </a>
                  </div>
                </div>
                <div className="mb-8 4xl:mb-0">
                  <h5 className="text-xl font-medium mb-5 md:mb-8 text-white">
                    Customer Service
                  </h5>
                  <div className="*:text-white *:mb-3 *:block *:w-fit">
                    <a href="/home" title="About Us">
                      About Us
                    </a>
                    <a href="/home" title="Contact us">
                      Contact us
                    </a>
                    <a href="/home" title="Privacy Policy">
                      Privacy Policy
                    </a>
                    <a href="/home" title="Terms of Use">
                      Terms of Use
                    </a>
                    <a href="/home" title="Privacy Policy">
                      Privacy Policy
                    </a>
                    <a href="/home" title="Affiliate Program">
                      Affiliate Program
                    </a>
                    <a href="/home" title="Areas of Service">
                      Areas of Service
                    </a>
                  </div>
                </div>
                <div className="mb-8 4xl:mb-0">
                  <h5 className="text-xl font-medium mb-5 md:mb-8 text-white">
                    Help Station
                  </h5>
                  <div className="*:text-white *:mb-3 *:block *:w-fit">
                    <a href="/home" title="FAQs">
                      FAQs
                    </a>
                    <a href="/home" title="Return Policy">
                      Return Policy
                    </a>
                    <a href="/home" title="Free Design Proofs">
                      Free Design Proofs
                    </a>
                    <a href="/home" title="Shipping">
                      Shipping
                    </a>
                    <a href="/home" title="Sample Kit">
                      Sample Kit
                    </a>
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
              <div className="search-box-wrapper relative w-full">
                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter your Email"
                  className="w-full h-[50px] rounded-full border border-transparent focus:border-primary outline-none pe-40 pl-5 py-2"
                />
                <button
                  title="Subscibe"
                  className="btn-primary !absolute right-0 uppercase white-border !min-h-[50px]"
                >
                  <span>Subscribe</span>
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
                <a
                  href="/home"
                  title="Facebook"
                  className="w-7 h-7 rounded-full bg-slate-600 flex items-center justify-center hover:bg-blue-600"
                >
                  <Image
                    src="/images/icons/facebook.svg"
                    alt="Facebook"
                    title="Facebook"
                    width="6"
                    height="12"
                  />
                </a>
                <a
                  href="/home"
                  title="Twitter"
                  className="w-7 h-7 rounded-full bg-slate-600 flex items-center justify-center hover:bg-sky-500"
                >
                  <Image
                    src="/images/icons/twitter.svg"
                    alt="Twitter"
                    title="Twitter"
                    width="14"
                    height="11"
                  />
                </a>
                <a
                  href="/home"
                  title="Linkedin"
                  className="w-7 h-7 rounded-full bg-slate-600 flex items-center justify-center hover:bg-sky-600"
                >
                  <Image
                    src="/images/icons/linkdn.svg"
                    alt="Linkedin"
                    title="Linkedin"
                    width="12"
                    height="12"
                  />
                </a>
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

export default Footer;
