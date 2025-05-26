import { useGoogleReCaptcha } from "react-google-recaptcha-v3";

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
