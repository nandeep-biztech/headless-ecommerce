import { useReCaptcha } from "next-recaptcha-v3";

export const useRecaptcha = () => {
  const { executeRecaptcha } = useReCaptcha();

  const generateRecaptchaToken = async (action: string) => {
    if (!executeRecaptcha) {
      console.warn("reCAPTCHA not ready, skipping token generation");
      return "";
    }

    try {
      return await executeRecaptcha(action);
    } catch (error) {
      console.error("reCAPTCHA token generation failed:", error);
      return "";
    }
  };

  return {
    generateRecaptchaToken,
  };
};
