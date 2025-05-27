import { useGoogleReCaptcha } from "../lib/GoogleRecaptcha";

export const useRecaptcha = () => {
  const { executeRecaptcha } = useGoogleReCaptcha();

  const generateRecaptchaToken = async (action: string) => {
    if (!executeRecaptcha) {
      return "";
    }
    return await executeRecaptcha(action);
  }

  return {
    generateRecaptchaToken
  }
}
