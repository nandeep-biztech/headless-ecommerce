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

export type Dictionary = {
  general: Record<string, string>;
  products: Record<string, string>;
  placeholders: Placeholders;
  errors: Errors;
  messages: Messages;
};

export type Dictionaries = {
  [locale: string]: () => Promise<Dictionary>;
};
