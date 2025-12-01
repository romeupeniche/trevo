import AsyncStorage from "@react-native-async-storage/async-storage";
import { Language } from "../types/I18n";

const APP_LANGUAGE_KEY = "appLanguage";

// Salva idioma
export const saveLanguage = async (lang: Language) => {
  try {
    await AsyncStorage.setItem(APP_LANGUAGE_KEY, lang);
  } catch (error) {
    console.error("Erro ao salvar idioma:", error);
  }
};

// Pega idioma
export const getLanguage = async (): Promise<Language | null> => {
  try {
    const saved = await AsyncStorage.getItem(APP_LANGUAGE_KEY);
    if (saved === "us" || saved === "br" || saved === "es") {
      return saved as Language;
    }
    return null;
  } catch (error) {
    console.error("Erro ao buscar idioma:", error);
    return null;
  }
};
