import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import {
  UserData,
  getCurrentUser,
  saveCurrentUser,
  clearCurrentUser,
  getLastUser,
  saveLastUser,
} from "../storage/authStorage";

type AuthContextType = {
  user: UserData | null;
  lastUser: UserData | null;
  isLoading: boolean;
  login: (data: UserData) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserData | null>(null);
  const [lastUser, setLastUser] = useState<UserData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadAuthData = async () => {
      const currentUser = await getCurrentUser();

      const lastLoggedInUser = await getLastUser();

      if (currentUser) {
        setUser(currentUser);
      }
      setLastUser(lastLoggedInUser);
      setIsLoading(false);
    };

    loadAuthData();
  }, []);

  const login = async (data: UserData) => {
    setUser(data);
    setLastUser(data);
    await saveCurrentUser(data);
    await saveLastUser(data);
  };

  const logout = async () => {
    setUser(null);

    await clearCurrentUser();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        lastUser,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside of an AuthProvider");
  }
  return context;
};
