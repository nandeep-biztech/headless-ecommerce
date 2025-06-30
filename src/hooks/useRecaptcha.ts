import { useReCaptcha } from "next-recaptcha-v3";

export const useRecaptcha = () => {
  const { executeRecaptcha } = useReCaptcha();

  const generateRecaptchaToken = async (action: string) => {
    if (!executeRecaptcha) {
      return "";
    }
    return await executeRecaptcha(action);
  };

  return {
    generateRecaptchaToken,
  };
};
