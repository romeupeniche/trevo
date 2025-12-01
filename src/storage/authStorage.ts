import AsyncStorage from "@react-native-async-storage/async-storage";

const CURRENT_USER_KEY = "currentUser";
const LAST_USER_KEY = "lastUser";

export type UserData = {
  username: string;
  name: string;
};

export const saveCurrentUser = async (data: UserData) => {
  try {
    await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Erro ao salvar usuário atual:", error);
  }
};

export const getCurrentUser = async (): Promise<UserData | null> => {
  try {
    const jsonValue = await AsyncStorage.getItem(CURRENT_USER_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (error) {
    console.error("Erro ao buscar usuário atual:", error);
    return null;
  }
};

export const clearCurrentUser = async () => {
  try {
    await AsyncStorage.removeItem(CURRENT_USER_KEY);
  } catch (error) {
    console.error("Erro ao limpar usuário atual:", error);
  }
};
export const saveLastUser = async (data: UserData) => {
  try {
    await AsyncStorage.setItem(LAST_USER_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Erro ao salvar último usuário:", error);
  }
};

export const getLastUser = async (): Promise<UserData | null> => {
  try {
    const jsonValue = await AsyncStorage.getItem(LAST_USER_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (error) {
    console.error("Erro ao buscar último usuário:", error);
    return null;
  }
};
