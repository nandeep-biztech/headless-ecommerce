"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import * as Checkbox from "@radix-ui/react-checkbox";
import { CheckIcon } from "@radix-ui/react-icons";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import InputField from "./InputField";

const schema = z
  .object({
    firstName: z.string().min(1, "First name is required."),
    lastName: z.string().min(1, "Last name is required."),
    email: z
      .string()
      .min(1, "Email is required.")
      .email("Please enter a valid email."),
    password: z.string().min(6, "Password should be at least 6 characters."),
    confirmPassword: z
      .string()
      .min(6, "Confirm password should be at least 6 characters."),
    showPassword: z.boolean(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type FormData = z.infer<typeof schema>;

const RegisterForm = () => {
  const inputClassName =
    "w-full h-[50px] rounded-full border focus:border-primary outline-none px-4 py-2";
  const methods = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: "onChange",
    defaultValues: {
      showPassword: false,
    },
  });
  const { handleSubmit, watch, register, setValue } = methods;

  const onSubmit = (data: FormData) => {
    console.log(data);
  };

  const showPassword = watch("showPassword");
  return (
    <>
      <section>
        <div className="container">
          <h2 className="text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] text-center font-medium pb-6 xl:pb-10 pt-[20px] xl:pt-[54px] 2xl:pt-[70px]">
            Create New Account
          </h2>
          <div className="*:border *:rounded-lg *:p-4 lg:*:p-7">
            <div className="w-full max-w-[680px] mx-auto">
              <h3 className="text-lg lg:text-2xl 2xl:text-3xl font-medium border-b mb-5 pb-5">
                New Customers
              </h3>
              <p className="text-lightgray mb-5">
                If you have an account, sign in with your email address.
              </p>
              <FormProvider {...methods}>
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="mb-4">
                    <label
                      className="md:text-lg mb-1.5 block"
                      htmlFor="firstName"
                    >
                      First Name
                    </label>
                    <InputField name="firstName" className={inputClassName} />
                  </div>
                  <div className="mb-4">
                    <label
                      className="md:text-lg mb-1.5 block"
                      htmlFor="lastName"
                    >
                      Last Name
                    </label>
                    <InputField name="lastName" className={inputClassName} />
                  </div>
                  <div className="mb-4">
                    <label className="md:text-lg mb-1.5 block" htmlFor="email">
                      Email
                    </label>
                    <InputField
                      type="email"
                      name="email"
                      className={inputClassName}
                    />
                  </div>
                  <div className="mb-4">
                    <label
                      className="md:text-lg mb-1.5 block"
                      htmlFor="password"
                    >
                      Password
                    </label>
                    <InputField
                      showPassword={showPassword}
                      type="password"
                      name="password"
                      className={inputClassName}
                    />
                  </div>
                  <div className="mb-4">
                    <label
                      className="md:text-lg mb-1.5 block"
                      htmlFor="confirmPassword"
                    >
                      Confirm Password
                    </label>
                    <InputField
                      showPassword={showPassword}
                      type="password"
                      name="confirmPassword"
                      className={inputClassName}
                    />
                  </div>
                  <div className="flex items-center mb-9">
                    <Checkbox.Root
                      {...register("showPassword")}
                      className="flex size-5 appearance-none border items-center justify-center rounded bg-white outline-none hover:bg-violet3"
                      defaultChecked={showPassword}
                      onCheckedChange={(checked) =>
                        setValue("showPassword", checked === true)
                      }
                      id="c1"
                      title="Show Password"
                    >
                      <Checkbox.Indicator>
                        <CheckIcon />
                      </Checkbox.Indicator>
                    </Checkbox.Root>
                    <label
                      className="pl-2 leading-none cursor-pointer lg:text-lg"
                      htmlFor="c1"
                    >
                      Show Password
                    </label>
                  </div>
                  <div>
                    <button
                      title="Proceed To Checkout"
                      className="btn btn-primary  w-full md:w-56 uppercase !px-2 flex justify-center items-center transition-all duration-300 ease-in"
                    >
                      <span>Create An Account</span>
                    </button>
                  </div>
                </form>
              </FormProvider>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default RegisterForm;
