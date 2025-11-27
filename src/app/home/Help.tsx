import React from "react";
import { WidgetAPI } from "headless-api-wrapper-types";
import Image from "next/image";
interface HelpProps {
  type: string;
  contactInfo: WidgetAPI.ContactInfo;
}
const Help = ({ type, contactInfo }: HelpProps) => {
  return type == "desktop" ? (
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
          <a
            href={`tel:${contactInfo?.number}`}
            title={contactInfo?.number}
            className="text-base font-medium leading-6 block"
          >
            {contactInfo?.number}
          </a>
          <a
            href={`mailto:${contactInfo?.email}`}
            title={contactInfo?.email}
            className="text-base font-medium leading-6 block"
          >
            {contactInfo?.email}
          </a>
        </div>
      </div>
    </div>
  ) : (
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
        <div className="pl-2">
          <a
            href={`tel:${contactInfo?.number}`}
            title={contactInfo?.number}
            className="text-base font-medium leading-6 block"
          >
            {contactInfo?.number}
          </a>
          <a
            href={`mailto:${contactInfo?.email}`}
            title={contactInfo?.email}
            className="text-base font-medium leading-6 block"
          >
            {contactInfo?.email}
          </a>
        </div>
      </div>
    </div>
  );
};

export default Help;
