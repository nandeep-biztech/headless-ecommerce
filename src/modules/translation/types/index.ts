type Placeholders = {
  [key: string]: string;
};

type Errors = {
  [field: string]: {
    [errorType: string]: string;
  };
};

type Messages = {
  [category: string]: {
    [messageType: string]: string;
  };
};

type Pagination = {
  prevLabel: string;
  nextLabel: string;
  showing: string;
  of: string;
  results: string;
  for: string;
  resultsPerPage: string;
};

export type SocialMediaShareType = {
  facebook: { title: string };
  twitter: { title: string };
  linkedin: { title: string };
  whatsapp: { title: string; message: string };
  email: { title: string };
  copyLink: { title: string; copied?: string };
};

export type Dictionary = {
  general: Record<string, string>;
  products: Record<string, string>;
  placeholders: Placeholders;
  errors: Errors;
  messages: Messages;
  pagination: Pagination;
  registration: {
    createAccount: string;
    newCustomers: string;
    ifYouHaveAnAccount: string;
    benefits: string;
    checkoutAsNewCustomer: string;
    checkoutUsingYourAccount: string;
  };
  login: {
    customerLogin: string;
    registeredCustomers: string;
    ifYouHaveAnAccount: string;
  };
  forgotPassword: {
    forgotYourPassword: string;
    instruction: string;
  };
  customer: {
    label: Record<string, string>;
    account: Record<string, string>;
    reviews: Record<string, string>;
    addresses: Record<string, string>;
    addNewAddress: Record<string, string>;
  };
  cart: Record<string, string>;
  checkout: Record<string, string>;
  quote: Record<string, string>;
  orderDetails: Record<string, string>;
  socialMediaShare: SocialMediaShareType;
  cookieConsent: {
    acceptAll: string;
    rejectAll: string;
    cookies: string;
  };
  dialogs: Record<string, string>;
};

export type Dictionaries = {
  [locale: string]: () => Promise<Dictionary>;
};
