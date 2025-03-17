import * as RadioGroup from "@radix-ui/react-radio-group";
import { CartAPI } from "headless-api-wrapper-types";
import { Alert } from "headless-ui-components/Utilities/Alert";
import { useEffect, useImperativeHandle } from "react";
import { useForm, Controller } from "react-hook-form";

interface Props {
  className?: string;
  headingClassName?: string;
  radioRootClassName?: string;
  containerClassName?: string;
  tableClassName?: string;
  rowClassName?: string;
  radioItemContainerClassName?: string;
  radioItemClassName?: string;
  radioItemDisabledClassName?: string;
  radioContainerClassName?: string;
  radioClassName?: string;
  errorMessageClassName?: string;
  shippingRates: CartAPI.ShippingRate[];
  localization: {
    noQuotesAvailable: string;
    shippingMethod?: string;
    shippingRequired: string;
  };
  triggerValidationRef?: React.RefObject<() => void>;
  defaultFormValues?: CartAPI.ShippingMethod;
  onShippingMethodChange: (shippingMethod: CartAPI.ShippingMethod) => void;
}

const CheckoutShippingMethod = ({
  className = "border rounded-lg p-3 lg:p-5 h-fit last:mb-0",
  headingClassName = "text-lg lg:text-2xl 2xl:text-3xl font-medium border-b mb-5 pb-5",
  radioRootClassName = "flex flex-col gap-2",
  containerClassName = "border rounded-lg",
  tableClassName = "border-collapse border w-full table-auto rounded-lg overflow-hidden",
  rowClassName = "cursor-pointer",
  radioItemContainerClassName = "p-2.5 border rounded-tl-lg",
  radioItemClassName = "inline-flex items-center cursor-pointer",
  radioItemDisabledClassName = "disabled:cursor-not-allowed",
  radioContainerClassName = "relative w-4 h-4 border-2 rounded-full flex justify-center items-center bg-white",
  radioClassName = "absolute w-2 h-2 bg-primary rounded-full",
  errorMessageClassName = "text-error",
  shippingRates,
  localization,
  triggerValidationRef,
  defaultFormValues,
  onShippingMethodChange,
}: Props) => {
  const methods = useForm({
    mode: "onChange",
    defaultValues: defaultFormValues,
  });

  const {
    setValue,
    control,
    formState: { errors },
    trigger,
    watch,
  } = methods;

  const shippingMethodCode = watch("shippingMethodCode");
  const shippingCarrierCode = watch("shippingCarrierCode");

  useEffect(() => {
    const selectedRate = shippingRates.find(
      (rate) => rate.carrierCode === defaultFormValues?.shippingMethodCode
    );
    if (selectedRate?.available) {
      if (defaultFormValues?.shippingCarrierCode) {
        setValue("shippingCarrierCode", defaultFormValues.shippingCarrierCode);
      }
      if (defaultFormValues?.shippingMethodCode) {
        setValue("shippingMethodCode", defaultFormValues.shippingMethodCode);
      }
    } else {
      setValue("shippingCarrierCode", "");
      setValue("shippingMethodCode", "");
    }
  }, [defaultFormValues, setValue]);

  useEffect(() => {
    onShippingMethodChange({ shippingMethodCode, shippingCarrierCode });
  }, [shippingMethodCode]);

  useImperativeHandle(triggerValidationRef, () => async () => {
    const isValid = await trigger();
    return isValid;
  });
  return (
    <div className={className}>
      {localization.shippingMethod && (
        <h3 className={headingClassName}>{localization.shippingMethod}</h3>
      )}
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
            required: localization.shippingRequired,
          }}
          render={({ field }) => (
            <RadioGroup.Root
              className={radioRootClassName}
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
              <div className={containerClassName}>
                <table className={tableClassName}>
                  <tbody>
                    {shippingRates.map((rate) => (
                      <tr
                        key={rate.carrierCode}
                        className={`${rowClassName} ${
                          !rate.available ? radioItemDisabledClassName : ""
                        }`}
                        onClick={() => {
                          if (rate.available) {
                            setValue("shippingMethodCode", rate.methodCode);
                            setValue("shippingCarrierCode", rate.carrierCode);
                            field.onChange(rate.methodCode);
                          }
                        }}
                      >
                        <td className={radioItemContainerClassName}>
                          <RadioGroup.Item
                            key={`rate-${rate.carrierCode}`}
                            value={rate.carrierCode}
                            disabled={!rate.available}
                            className={`${radioItemClassName} ${
                              !rate.available ? radioItemDisabledClassName : ""
                            }`}
                          >
                            <div className={radioContainerClassName}>
                              <RadioGroup.Indicator
                                className={radioClassName}
                              />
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
        <p className={errorMessageClassName}>
          {errors.shippingMethodCode.message as string}
        </p>
      )}
    </div>
  );
};

export default CheckoutShippingMethod;
