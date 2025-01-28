export const trimSpaces = <T extends Record<string, unknown>>(data: T): T => {
  const trimmedData: Partial<T> = {};

  for (const key in data) {
    const value = data[key];

    if (typeof value === "string") {
      trimmedData[key] = value.trim() as T[typeof key];
    } else if (typeof value === "number") {
      trimmedData[key] = parseFloat(value.toString().trim()) as T[typeof key];
    } else if (typeof value === "object" && value !== null) {
      trimmedData[key] = trimSpaces(
        value as Record<string, unknown>
      ) as T[typeof key];
    } else {
      trimmedData[key] = value;
    }
  }

  return trimmedData as T;
};

export const trimSpace = (value: string): string => value.trim();

export const sanitizeInput = (input: string): string => {
  return input.replace(/\s+/g, " ").trim();
};
