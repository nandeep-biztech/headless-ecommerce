import * as RadioGroup from "@radix-ui/react-radio-group";
import { AccountAPI } from "headless-api-wrapper-types";
import { useEffect, useImperativeHandle } from "react";
import { Controller, useForm } from "react-hook-form";

interface Props {
  localization: {
    paymentMethod?: string;
    paymentMethodRequired: string;
  };
  paymentMethods: AccountAPI.PaymentMethod[];
  className?: string;
  headingClassName?: string;
  itemClassName?: string;
  titleClassName?: string;
  radioContainerClassName?: string;
  radioClassName?: string;
  errorMessageClassName?: string;
  paymentMethodCode?: string;
  triggerValidationRef?: React.RefObject<() => void>;
  onPaymentMethodChange: (paymentMethodCode: string) => void;
}

const CheckoutPaymentMethod = ({
  localization,
  paymentMethods,
  className = "flex flex-col gap-2",
  headingClassName = "text-lg lg:text-2xl 2xl:text-3xl font-medium border-b mb-5 pb-5",
  itemClassName = "inline-flex items-center cursor-pointer mb-4 border-b pb-4",
  titleClassName = "md:text-lg ml-2",
  radioContainerClassName = "relative w-4 h-4 border-2 rounded-full flex justify-center items-center bg-white",
  radioClassName = "absolute w-2 h-2 bg-primary rounded-full",
  errorMessageClassName = "text-error",
  paymentMethodCode,
  triggerValidationRef,
  onPaymentMethodChange,
}: Props) => {
  const methods = useForm({
    mode: "onChange",
    defaultValues: {
      paymentMethodCode: paymentMethodCode,
    },
  });

  const {
    setValue,
    control,
    formState: { errors },
    trigger,
    watch,
  } = methods;

  const paymentMethod = watch("paymentMethodCode");

  useImperativeHandle(triggerValidationRef, () => async () => {
    const isValid = await trigger();
    return isValid;
  });

  useEffect(() => {
    if (paymentMethod) onPaymentMethodChange(paymentMethod);
  }, [paymentMethod]);

  return (
    <>
      {localization.paymentMethod && (
        <h3 className={headingClassName}>{localization.paymentMethod}</h3>
      )}
      <Controller
        name="paymentMethodCode"
        control={control}
        rules={{
          required: localization?.paymentMethodRequired,
        }}
        render={({ field }) => (
          <RadioGroup.Root
            className={className}
            value={paymentMethod}
            onValueChange={(value) => {
              setValue("paymentMethodCode", value);
              field.onChange(value);
            }}
          >
            {paymentMethods.map((method) => (
              <RadioGroup.Item value={method.code} className={itemClassName} key={method.code}>
                <div className={radioContainerClassName}>
                  <RadioGroup.Indicator className={radioClassName} />
                </div>
                <span className={titleClassName}>{method.title}</span>
              </RadioGroup.Item>
            ))}
          </RadioGroup.Root>
        )}
      />
      {errors.paymentMethodCode && (
        <p className={errorMessageClassName}>
          {errors.paymentMethodCode.message as string}
        </p>
      )}
    </>
  );
};

export default CheckoutPaymentMethod;
