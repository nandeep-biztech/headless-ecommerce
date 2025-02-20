"use client";

import { useLocalization } from "@/contexts/LocalizationContext";
import { OrderAPI } from "headless-api-wrapper-types";

const OrderInformation = ({
  shippingAddress,
  billingAddress,
  shippingMethod,
  paymentMethod,
}: {
  shippingAddress: OrderAPI.OrderAddressDetails;
  billingAddress: OrderAPI.OrderAddressDetails;
  shippingMethod: string;
  paymentMethod: string;
}) => {
  const { localization } = useLocalization();

  return (
    <div className="mt-7 md:mt-10 xl:mt-12">
      <div className="border-b pb-3 lg:pb-5 mb-4 lg:mb-7 flex items-center justify-between flex-wrap gap-y-1.5 md:gap-y-0">
        <h3 className="text-xl lg:text-2xl 2xl:text-3xl font-medium w-full md:w-auto">
          {localization.orderDetails.orderInformation}
        </h3>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-2 4xl:grid-cols-3 gap-8">
        {shippingAddress && (
          <div className="p-5 border rounded-lg">
            <div className="flex justify-between items-center mb-2.5">
              <p className="lg:text-lg 2xl:text-xl font-medium">
                {shippingAddress.firstname} {shippingAddress.lastname}
              </p>
              <div className="flex gap-x-1">
                <p className="text-lightgray bg-lightgray/[0.08] font-semibold border border-lightgray text-[12px] leading-4 px-2.5 py-1 rounded-2xl">
                  {localization.orderDetails.shipping}
                </p>
              </div>
            </div>
            <p className="text-lightgray xl:text-lg mb-1.5">
              {shippingAddress.company}
            </p>
            <p className="text-lightgray xl:text-lg mb-1.5">
              {localization.orderDetails.address}:{" "}
              {shippingAddress.street.join(", ")}
            </p>
            <p className="text-lightgray xl:text-lg mb-1.5">
              {shippingAddress.city}
              {", "}
              {shippingAddress.region}
              {", "}
              {shippingAddress.postcode}
            </p>
            <p className="text-lightgray xl:text-lg mb-1.5">
              {shippingAddress.countryId}
            </p>
            <p className="flex gap-x-0.5">
              <span className="text-lightgray xl:text-lg">T:</span>
              <a
                href={`tel:${shippingAddress.telephone}`}
                title={shippingAddress.telephone}
                className="text-lightgray xl:text-lg"
              >
                {shippingAddress.telephone}
              </a>
            </p>
          </div>
        )}
        {billingAddress && (
          <div className="p-5 border rounded-lg">
            <div className="flex justify-between items-center mb-2.5">
              <p className="lg:text-lg 2xl:text-xl font-medium">
                {billingAddress.firstname} {billingAddress.lastname}
              </p>
              <div className="flex gap-x-1">
                <p className="text-lightgray bg-lightgray/[0.08] font-semibold border border-lightgray text-[12px] leading-4 px-2.5 py-1 rounded-2xl">
                  {localization.orderDetails.billing}
                </p>
              </div>
            </div>
            <p className="text-lightgray xl:text-lg mb-1.5">
              {billingAddress.company}
            </p>
            <p className="text-lightgray xl:text-lg mb-1.5">
              {localization.orderDetails.address}:{" "}
              {billingAddress.street.join(", ")}
            </p>
            <p className="text-lightgray xl:text-lg mb-1.5">
              {billingAddress.city}
              {", "}
              {billingAddress.region}
              {", "}
              {billingAddress.postcode}
            </p>
            <p className="text-lightgray xl:text-lg mb-1.5">
              {billingAddress.countryId}
            </p>
            <p className="flex gap-x-0.5">
              <span className="text-lightgray xl:text-lg">T:</span>
              <a
                href={`tel:${billingAddress.telephone}`}
                title={billingAddress.telephone}
                className="text-lightgray xl:text-lg"
              >
                {billingAddress.telephone}
              </a>
            </p>
          </div>
        )}
        {(paymentMethod || shippingMethod) && (
          <div className="p-5 border rounded-lg">
            <div className="flex justify-between items-center mb-2.5">
              <p className="lg:text-lg 2xl:text-xl font-medium">
                {localization.orderDetails.methodInformation}
              </p>
            </div>
            {paymentMethod && (
              <p className="text-lightgray xl:text-lg mb-1.5">
                {localization.orderDetails.payment}: {paymentMethod}
              </p>
            )}
            {shippingMethod && (
              <p className="text-lightgray xl:text-lg">
                {localization.orderDetails.shipping}: {shippingMethod}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderInformation;
