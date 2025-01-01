"use client";

import {
  Alert,
  RegisterForm,
  RegisterFormData,
  useAlert,
} from "headless-ui-components";

import { registerUser } from "@/actions/customer";
import { RegisterViewProps } from "./RegisterView.types";
import { omit } from "lodash";

const RegisterView = ({
  config,
  formLocalization,
  viewLocalization,
  errorsLocalization,
}: RegisterViewProps) => {
  const { alert, showAlert, clearAlert } = useAlert();

  const onSubmit = async (data: RegisterFormData, reset: () => void) => {
    clearAlert();
    try {
      const dataToSubmit = omit(data, ["confirmPassword", "showPassword"]);
      const response = await registerUser(dataToSubmit); // Pass data to the server
      if (response.status === "success") {
        reset();
        showAlert(
          response.message || viewLocalization.registerSuccess,
          "success"
        );
      } else {
        showAlert(response.message || viewLocalization.error, "error");
      }
    } catch (error) {
      console.error("Error registering user:", error);
      showAlert(viewLocalization.error, "error");
    }
  };

  return (
    <section>
      <div className="container">
        <h2 className="text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] text-center font-medium pb-6 xl:pb-10 pt-[20px] xl:pt-[54px] 2xl:pt-[70px]">
          {viewLocalization.createAccount}
        </h2>
        <div className="*:border *:rounded-lg *:p-4 lg:*:p-7">
          <div className="w-full max-w-[680px] mx-auto">
            <h3 className="text-lg lg:text-2xl 2xl:text-3xl font-medium border-b mb-5 pb-5">
              {viewLocalization.newCustomers}
            </h3>
            <p className="text-lightgray mb-5">
              {viewLocalization.ifYouHaveAnAccount}
            </p>
            {alert && <Alert message={alert.message} type={alert.type} />}
            <RegisterForm
              config={config}
              formLabelLocalization={formLocalization}
              errorsLocalization={errorsLocalization}
              onSubmit={onSubmit}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegisterView;
