"use client";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useAuthenticate } from "@/hooks/useAuthenticate";
import { useCustomer } from "@/hooks/useCustomer";
import { Alert } from "headless-ui-components/Utilities/Alert";
import {
  ResetPasswordFormData,
  ResetPasswordForm,
} from "headless-ui-components/Auth/ResetPassword";
import { useSearchParams } from "next/navigation";
import { useRouter } from "nextjs-toploader/app";
import { useEffect } from "react";
import NotFoundPage from "../../app/[locale]/(ecommerce)/not-found";
import { useSetting } from "@/contexts/SettingContext";

const ResetPasswordView = () => {
  const { passwordSettings } = useSetting();
  const { isLoggedIn } = useCustomer();
  const router = useRouter();
  const { localization } = useLocalization();
  const { handleResetPassword, clearAlert, alert } = useAuthenticate();
  const searchParams = useSearchParams();

  const id = parseInt(searchParams.get("id") || "");
  const token = searchParams.get("token");

  const formLocalization = {
    newPasswordLabel: localization.customer.label.newPassword,
    confirmPasswordLabel: localization.customer.label.confirmPassword,
    showPasswordLabel: localization.customer.label.showPassword,
    setANewPassword: localization.customer.label.setANewPassword,
  };
  const errorsLocalization = {
    passwordMinLength: localization.errors.password.minLength,
    passwordStrength: localization.errors.password.strength,
    passwordsMismatch: localization.errors.password.mismatch,
  };

  useEffect(() => {
    if (isLoggedIn) {
      router.push("/");
    }
  }, [isLoggedIn, router]);

  if (!id || !token) {
    return <NotFoundPage />;
  }

  const handleSubmit = async (
    data: ResetPasswordFormData,
    reset: () => void
  ) => {
    await handleResetPassword(data, id, token, reset);
  };
  return (
    <section>
      <div className="container">
        <h2 className="text-2xl lg:text-3xl 2xl:text-5xl 2xl:leading-[58px] text-center font-medium pb-6 xl:pb-10 pt-[20px] xl:pt-[54px] 2xl:pt-[70px]">
          {localization.customer.label.setANewPassword}
        </h2>
        <div className="*:border *:rounded-lg *:p-4 lg:*:p-7">
          <div className="w-full max-w-[680px] mx-auto">
            {alert && (
              <Alert
                message={alert.message}
                type={alert.type}
                onClose={clearAlert}
              />
            )}
            <ResetPasswordForm
              config={passwordSettings}
              formLabelLocalization={formLocalization}
              errorsLocalization={errorsLocalization}
              onSubmit={handleSubmit}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResetPasswordView;
