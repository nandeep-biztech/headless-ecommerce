/**
 * Validates and normalizes locale strings for Intl.NumberFormat
 * @param locale - The locale string to validate (e.g., "en_US", "fr_FR", "en")
 * @returns A valid locale string that can be used with Intl.NumberFormat
 */
export const validateLocale = (locale: string): string => {
  // First try the original locale
  try {
    if (Intl.NumberFormat.supportedLocalesOf(locale).length > 0) {
      return locale;
    }
  } catch {
    // Silently handle error and continue to next step
  }

  // Try to extract the base language (e.g., "en" from "en_US")
  try {
    const baseLocale = locale.split("_")[0];
    if (Intl.NumberFormat.supportedLocalesOf(baseLocale).length > 0) {
      return baseLocale;
    }
  } catch {
    // Silently handle error and continue to fallback
  }

  // Fallback to "en"
  return "en";
};

/**
 * Formats a number as currency using the provided locale and currency
 * @param price - The price to format
 * @param locale - The locale string
 * @param currency - The currency object with currencyName, currencySymbol, and currencyRate
 * @returns Formatted currency string
 */
export const formatCurrency = (
  price: number,
  locale: string,
  currency: {
    currencyName: string;
    currencySymbol: string;
    currencyRate: string;
  }
): string => {
  const validLocale = validateLocale(locale);
  const convertedPrice = price * Number(currency.currencyRate);

  return new Intl.NumberFormat(validLocale, {
    style: "currency",
    currency: currency.currencyName,
    minimumFractionDigits: 2,
  }).format(convertedPrice);
};
