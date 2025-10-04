import { dictionaries, Locale } from "./dict";

export const getDictionary = async (locale: Locale) => {
  const dictionaryModule = await dictionaries[locale]();
  return dictionaryModule.default;
};
