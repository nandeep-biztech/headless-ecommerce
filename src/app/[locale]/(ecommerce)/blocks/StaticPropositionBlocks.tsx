import Image from "next/image";
import React from "react";

const StaticPropositionBlocks = () => {
  return (
    <section className="pb-[40px] xl:pb-[54px] 2xl:pb-[70px]">
      <div className="container container-small">
        <h2 className="text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium mb-4 xl:mb-8 text-center">
          PrintXpand India : The leader in customisation
        </h2>
        <div className="flex flex-wrap items-center gap-y-6 lg:gap-y-0 lg:-mx-12">
          <div className="w-full lg:px-12 lg:min-w-[600px] lg:w-[600px]">
            <Image
              src="/images/customisation.png"
              alt="customisation"
              title="customisation"
              width="600"
              height="528"
            />
          </div>
          <div className="w-full lg:px-12 lg:w-[calc(100%-600px)]">
            <p className="mb-3">
              For more than 20 years, VistaPrint has helped business owners,
              entrepreneurs and individuals create their identities with custom
              designs and professional marketing.
            </p>
            <p>
              Our online printing services are intended to help you find high
              quality customised products you need &ndash; visiting cards,
              personalized clothing, gifting products, and much more.
            </p>
            <ul className="mt-10">
              <li className="border-b mb-5 pb-5 last:border-b-0 last:pb-0 last:mb-0">
                <div className="flex items-center gap-x-7">
                  <Image
                    src="/images/icons/customisation-icon-1.png"
                    alt="Best Prices"
                    title="Best Prices"
                    width="28"
                    height="35"
                  />
                  <div>
                    <p className="md:text-lg font-medium mb-1">
                      Even Low Quantities @ Best Prices
                    </p>
                    <p className="text-lightgray text-sm md:text-base">
                      We offer low/ single product quantities at affordable
                      prices.
                    </p>
                  </div>
                </div>
              </li>
              <li className="border-b mb-5 pb-5 last:border-b-0 last:pb-0 last:mb-0">
                <div className="flex items-center gap-x-7">
                  <Image
                    src="/images/icons/customisation-icon-1.png"
                    alt="Best Prices"
                    title="Best Prices"
                    width="28"
                    height="35"
                  />
                  <div>
                    <p className="md:text-lg font-medium mb-1">
                      High quality products and Easy design
                    </p>
                    <p className="text-lightgray text-sm md:text-base">
                      Our wide selection of high-quality products and online
                      design tools make it easy for you to customize and order
                      your favourite products.
                    </p>
                  </div>
                </div>
              </li>
              <li className="border-b mb-5 pb-5 last:border-b-0 last:pb-0 last:mb-0">
                <div className="flex items-center gap-x-7">
                  <Image
                    src="/images/icons/customisation-icon-1.png"
                    alt="Best Prices"
                    title="Best Prices"
                    width="28"
                    height="35"
                  />
                  <div>
                    <p className="md:text-lg font-medium mb-1">
                      Free replacement or Full Refund
                    </p>
                    <p className="text-lightgray text-sm md:text-base">
                      We stand by everything we sell. So if you&rsquo;re not
                      satisfied, we&rsquo;ll make it right.
                    </p>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StaticPropositionBlocks;
