import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useEffect, useImperativeHandle } from "react";

import { InputField } from "headless-ui-components/Utilities/Input";
import Link from "next/link";

interface Props {
  handleEmailChange: (email: string) => void;
  localization: {
    emailLabel: string;
    emailRequired: string;
    emailInvalid: string;
    emailNotice: string;
    accountAfterCheckout: string;
    createAccount: string;
  };
  registerUrl: string;
  triggerValidationRef?: React.RefObject<() => Promise<boolean>>;
}

const CheckUserAccount = ({
  localization,
  handleEmailChange,
  registerUrl,
  triggerValidationRef,
}: Props) => {
  const schema = z.object({
    email: z.string().min(1, localization.emailRequired).email(localization.emailInvalid),
  });

  type FormData = z.infer<typeof schema>;
  const methods = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: "onChange",
  });
  const { watch, trigger } = methods;

  const email = watch("email");
  useEffect(() => {
    if (schema.safeParse({ email }).success) {
      handleEmailChange(email);
    }
  }, [email]);

  useImperativeHandle(triggerValidationRef, () => async () => {
    const isValid = await trigger();
    return isValid;
  });

  return (
    <FormProvider {...methods}>
      <div className="mb-4">
        <label className="md:text-lg mb-1.5 block" htmlFor="email">
          {localization.emailLabel}
          <sup className="text-error">*</sup>
        </label>
        <div className="relative flex gap-x-2.5 items-center">
          <InputField
            name="email"
            type="email"
            className="w-full h-11 md:h-[50px] rounded-full border focus:border-primary outline-none px-4 py-2"
            errorTextClassName="absolute left-0 top-full text-error"
          />
          <div className="group">
            <i className="fa-regular fa-circle-question text-lightgray"></i>
            <div className="hidden group-hover:block">
              <div className="group absolute z-50 rounded-sm text-center text-sm bottom-8 -right-2 max-w-56 w-max">
                <div className="rounded-sm bg-black py-1 px-2">
                  <p className="text-white text-left">
                    {localization.emailNotice}
                  </p>
                </div>
                <div className="absolute -bottom-1.5 right-2 h-0 w-fit border-l-8 border-r-8 border-t-8 border-transparent border-t-black"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-4 mt-6">
        {/* <p className="text-lightgray my-2">
          {localization.accountAfterCheckout}
        </p> */}
        <Link
          href={registerUrl}
          title={localization.createAccount}
          className="text-primary font-bold underline underline-offset-2 uppercase mb-4 block hover:decoration-transparent transition-all duration-300 ease-in"
        >
          {localization.createAccount}
        </Link>
      </div>
    </FormProvider>
  );
};

export default CheckUserAccount;
