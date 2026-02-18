"use client";

import { saveContactUsForm } from "@/actions/widget";
import { API_ROUTES } from "@/constants/apiRoutes";
import { useLocalization } from "@/contexts/LocalizationContext";
import { fetchClient } from "@/lib/fetchClient";
import { BreadcrumbItem } from "@/types/productList.types";
import { CmsPageAPI } from "headless-api-wrapper-types";
import {
  ContactUsForm,
  ContactUsFormData,
} from "headless-ui-components/CMSPage";
import { DynamicHTMLRenderer } from "headless-ui-components/DynamicHTMLRenderer";
import { Breadcrumb } from "headless-ui-components/Utilities/Breadcrumb";
import { Alert, useAlert } from "headless-ui-components/Utilities/Alert";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import CMSPageSkeleton from "./CMSPageSkeleton";
import { useRecaptcha } from "@/hooks/useRecaptcha";
import Image from "next/image";

const BreadcrumbLink = (props: React.ComponentProps<typeof Link>) => (
  <Link {...props} />
);

const ContactUsPage = () => {
  const { storeURL, localization } = useLocalization();
  const [mapSrc, setMapSrc] = useState("");
  const [contactUsDetail, setContactUsDetail] = useState<
    CmsPageAPI.ContactUsPageResponse["data"]
  >({} as CmsPageAPI.ContactUsPageResponse["data"]);
  const [isContactUsLoading, setIsContactUsLoading] = useState<boolean>(true);
  const { alert, showAlert, clearAlert } = useAlert();
  const { generateRecaptchaToken } = useRecaptcha();

  const getBreadcrumbItems = () => {
    const { home } = localization.general;
    const categoryItems: BreadcrumbItem[] = [
      { label: localization.general.contactUs },
    ];

    return [{ label: home, href: storeURL }, ...categoryItems];
  };

  useEffect(() => {
    const fetchCMSPageData = async () => {
      try {
        const response: CmsPageAPI.ContactUsPageResponse = await fetchClient
          .endpoint(API_ROUTES.GET_CONTACT_US_PAGE_DETAILS)
          .get();

        if (response?.status == "success") {
          setContactUsDetail(
            response?.data ?? ({} as CmsPageAPI.ContactUsPageResponse["data"])
          );
          const { storeDetail, googleMap } = response?.data || {};
          if (!storeDetail) {
            console.error("Store details are not available.");
            return;
          }
          const address = encodeURIComponent(
            [
              storeDetail.storeName,
              storeDetail.streetLine1,
              storeDetail.streetLine2,
              storeDetail.city,
              storeDetail.postcode,
              storeDetail.countryId,
            ]
              .filter(Boolean)
              .join(", ")
          );
          setMapSrc(
            `https://www.google.com/maps/embed/v1/place?key=${googleMap}&q=${address}&zoom=15&maptype=roadmap`
          );
        }
      } catch (error) {
        console.error("Error fetching category details:", error);
      } finally {
        setIsContactUsLoading(false);
      }
    };

    fetchCMSPageData();
  }, []);

  const errorsLocalization = {
    emailInvalid: localization.errors.email.invalid,
    maxLengthMessage: localization.errors.general.maxLength,
    messageRequired: localization.errors.message.required,
    nameRequired: localization.errors.name.required,
    phoneRequired: localization.errors.phoneNumber.required,
  };
  const labelLocalization = {
    nameLabel: localization.customer.label.name,
    emailLabel: localization.customer.label.email,
    phoneNumberLabel: localization.customer.addNewAddress.phoneNumberLabel,
    messageLabel: localization.customer.label.message,
    sendMessageLabel: localization.general.sendMessage,
  };

  const handleContactUsFormSubmit = async (
    formData: ContactUsFormData,
    reset: () => void
  ) => {
    const dataToSubmit = {
      ...formData,
      reCaptchaToken: await generateRecaptchaToken("contactUs"),
    };
    const response = await saveContactUsForm(dataToSubmit);
    let message: string;
    let messageType: "success" | "error";
    if (response?.status === "success") {
      reset();
      message = response?.message ?? localization.messages.contactUs.success;
      messageType = "success";
    } else {
      message =
        response?.message ?? localization.messages.general.unexpectedError;
      messageType = "error";
    }
    showAlert(message, messageType);
  };

  return (
    <>
      {isContactUsLoading ? (
        <CMSPageSkeleton />
      ) : (
        <>
          <Breadcrumb
            LinkComponent={BreadcrumbLink}
            items={getBreadcrumbItems()}
          />
          <div>
            <section className="">
              <div className="container container-small">
                <h1 className="text-center text-xl md:text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] font-medium mb-4 md:mb-7">
                  {localization.general.contactUs}
                </h1>
                <div className="w-full">
                  <iframe
                    className="w-full h-72 lg:h-[400px]"
                    height="400"
                    loading="lazy"
                    allowFullScreen
                    title={contactUsDetail?.storeDetail.storeName}
                    src={mapSrc}
                  ></iframe>
                </div>
                <div className="flex flex-col-reverse lg:flex-row flex-wrap items-start">
                  <div className="w-full lg:w-[445px] border lg:border-t-primary lg:border-t-[6px] rounded-lg px-4 md:px-8 py-8 md:py-14 mt-8 lg:-mt-10 z-10 bg-white">
                    <div className="text-lightgray md:text-lg mb-4 md:mb-8">
                      <DynamicHTMLRenderer
                        htmlContent={
                          contactUsDetail?.storeDetail?.message || ""
                        }
                        LinkComponent={BreadcrumbLink}
                        ImageComponent={Image}
                        storeURL={storeURL}
                      />
                    </div>
                    {contactUsDetail?.storeDetail.number && (
                      <div className="mb-4 md:mb-8">
                        <p className="text-lightgray mb-1.5">
                          {localization.general.callAnytime}
                        </p>
                        <a
                          href={`tel:${contactUsDetail?.storeDetail.number}`}
                          title={contactUsDetail?.storeDetail.number}
                          className="font-medium text-lg lg:text-xl block w-fit"
                        >
                          {contactUsDetail?.storeDetail.number}
                        </a>
                      </div>
                    )}
                    {contactUsDetail?.storeDetail.email && (
                      <div className="mb-4 md:mb-8">
                        <p className="text-lightgray mb-1.5">
                          {localization.general.sendEmail}
                        </p>
                        <a
                          href={`mailto:${contactUsDetail?.storeDetail.email}`}
                          title={contactUsDetail?.storeDetail.email}
                          className="font-medium text-lg lg:text-xl block w-fit"
                        >
                          {contactUsDetail?.storeDetail.email}
                        </a>
                      </div>
                    )}
                    {contactUsDetail?.storeDetail.streetLine1 && (
                      <div className="mb-4 md:mb-8">
                        <p className="text-lightgray mb-1.5">Address</p>
                        <address className="not-italic font-medium text-lg lg:text-xl block">
                          {contactUsDetail?.storeDetail.streetLine1}{" "}
                          {contactUsDetail?.storeDetail.streetLine2}{" "}
                          {contactUsDetail?.storeDetail.city}{" "}
                          {contactUsDetail?.storeDetail.postcode}{" "}
                          {contactUsDetail?.storeDetail.countryId}
                        </address>
                      </div>
                    )}
                    {contactUsDetail?.storeDetail?.socialMediaLinks && (
                      <div className="mt-4 md:mt-8 border-t pt-4 md:pt-8">
                        <div className="flex gap-x-2">
                          <DynamicHTMLRenderer
                            htmlContent={
                              contactUsDetail?.storeDetail?.socialMediaLinks ||
                              ""
                            }
                            LinkComponent={BreadcrumbLink}
                            ImageComponent={Image}
                            storeURL={storeURL}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="w-full lg:flex-1 lg:ps-8">
                    <h3 className="text-lg lg:text-2xl 2xl:text-3xl font-medium border-b mb-5 py-5">
                      {localization.general.getInTouchWithUs}
                    </h3>
                    {alert && (
                      <Alert
                        message={alert.message}
                        type={alert.type}
                        onClose={clearAlert}
                      />
                    )}
                    <ContactUsForm
                      labelLocalization={labelLocalization}
                      errorsLocalization={errorsLocalization}
                      onFormSubmit={handleContactUsFormSubmit}
                    />
                  </div>
                </div>
              </div>
            </section>
          </div>
        </>
      )}
    </>
  );
};

export default ContactUsPage;
