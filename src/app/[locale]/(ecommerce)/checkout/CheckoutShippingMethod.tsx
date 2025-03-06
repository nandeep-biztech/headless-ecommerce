import * as RadioGroup from "@radix-ui/react-radio-group";
import { CartAPI } from "headless-api-wrapper-types";
import { Alert } from "headless-ui-components/Utilities/Alert";
import { useImperativeHandle } from "react";
import { useForm, Controller } from "react-hook-form";

interface Props {
  shippingRates: CartAPI.ShippingRate[];
  localization: {
    noQuotesAvailable: string;
    shippingMethod: string;
  };
  triggerValidationRef?: React.RefObject<() => void>;
}

const CheckoutShippingMethod = ({
  shippingRates,
  localization,
  triggerValidationRef,
}: Props) => {
  const methods = useForm({
    mode: "onChange",
    defaultValues: {
      shippingMethodCode: "",
      shippingCarrierCode: "",
    },
  });

  const {
    setValue,
    control,
    formState: { errors },
    trigger,
  } = methods;

  useImperativeHandle(triggerValidationRef, () => async () => {
    const isValid = await trigger();
    return isValid;
  });
  return (
    <div className="border rounded-lg p-3 lg:p-5 h-fit last:mb-0">
      <h3 className="text-lg lg:text-2xl 2xl:text-3xl font-medium border-b mb-5 pb-5">
        {localization.shippingMethod}
      </h3>
      {shippingRates.length === 0 && (
        <Alert
          message={localization.noQuotesAvailable}
          type="info"
          autoDismissTime={0}
        />
      )}
      {shippingRates.length > 0 && (
        <Controller
          name="shippingMethodCode"
          control={control}
          rules={{
            required: "Please select a shipping method.",
          }}
          render={({ field }) => (
            <RadioGroup.Root
              className="flex flex-col gap-2"
              value={field.value}
              onValueChange={(value) => {
                const selectedRate = shippingRates.find(
                  (rate) => rate.carrierCode === value
                );

                if (selectedRate) {
                  setValue("shippingMethodCode", selectedRate.methodCode);
                  setValue("shippingCarrierCode", selectedRate.carrierCode);
                  field.onChange(value);
                }
              }}
            >
              <div className="border rounded-lg">
                <table
                  aria-hidden="true"
                  className="border-collapse border w-full table-auto rounded-lg overflow-hidden"
                >
                  <tbody>
                    {shippingRates.map((rate) => (
                      <tr key={rate.carrierCode}>
                        <td className="p-2.5 border rounded-tl-lg">
                          <RadioGroup.Item
                            key={`rate-${rate.carrierCode}`}
                            value={rate.carrierCode}
                            disabled={!rate.available}
                            className={`inline-flex items-center cursor-pointer ${
                              !rate.available
                                ? "disabled:cursor-not-allowed"
                                : ""
                            }`}
                          >
                            <div className="relative w-4 h-4 border-2 rounded-full flex justify-center items-center bg-white">
                              <RadioGroup.Indicator className="absolute w-2 h-2 bg-primary rounded-full" />
                            </div>
                          </RadioGroup.Item>
                        </td>
                        {rate.available ? (
                          <>
                            <td className="p-2.5 border lg:text-lg">
                              {rate.amount}
                            </td>
                            <td className="p-2.5 border lg:text-lg">
                              {rate.carrierTitle}
                            </td>
                            <td className="p-2.5 border rounded-tr-lg lg:text-lg">
                              {rate.methodTitle}
                            </td>
                          </>
                        ) : (
                          <>
                            <td className="p-2.5 border lg:text-lg">
                              {rate.amount}
                            </td>
                            <td className="p-2.5 border rounded-tr-lg lg:text-lg">
                              {rate.carrierTitle}
                            </td>
                            <td className="p-2.5 border lg:text-lg">
                              {rate.errorMessage && (
                                <Alert
                                  message={rate.errorMessage}
                                  type="error"
                                  autoDismissTime={0}
                                />
                              )}
                            </td>
                          </>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </RadioGroup.Root>
          )}
        />
      )}
      {errors.shippingMethodCode && (
        <p className="text-error">
          {errors.shippingMethodCode.message as string}
        </p>
      )}
    </div>
  );
};

export default CheckoutShippingMethod;
