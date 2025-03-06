import { useCheckout } from "@/hooks/useCheckout";
import { useEffect } from "react";
import * as RadioGroup from "@radix-ui/react-radio-group";

interface Props {
  localization: {
    paymentMethod: string;
  };
}

const CheckoutPaymentMethod = ({ localization }: Props) => {
  const { paymentMethods, fetchPaymentMethods } = useCheckout();

  useEffect(() => {
    fetchPaymentMethods();
  }, []);

  return (
    <>
      <h3 className="text-lg lg:text-2xl 2xl:text-3xl font-medium border-b mb-5 pb-5">
        {localization.paymentMethod}
      </h3>
      {paymentMethods.map((method) => (
        <div className="mb-4 border-b pb-4" key={method.code}>
          <RadioGroup.Root className="flex flex-col gap-2">
            <RadioGroup.Item
              value={method.code}
              className="inline-flex items-center cursor-pointer"
            >
              <div className="relative w-4 h-4 border-2 rounded-full flex justify-center items-center bg-white">
                <RadioGroup.Indicator className="absolute w-2 h-2 bg-primary rounded-full" />
              </div>
              <span className="md:text-lg ml-2">{method.title}</span>
            </RadioGroup.Item>
          </RadioGroup.Root>
        </div>
      ))}
    </>
  );
};

export default CheckoutPaymentMethod;
