"use client";

import { createContext, useContext, useState, useEffect } from "react";

type AuthContextType = {
  apiToken: string | null;
  refreshToken: string | null;

  userName: string | null;
  userEmail: string | null;
  azureAdId: string | null;

  setTokens: (access: string | null, refresh: string | null) => void;
  setUserInfo: (info: { name: string; email: string; azureId: string }) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType>({
  apiToken: null,
  refreshToken: null,
  userName: null,
  userEmail: null,
  azureAdId: null,
  setTokens: () => {},
  setUserInfo: () => {},
  logout: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [apiToken, setApiToken] = useState<string | null>(null);
  const [refreshToken, setRefreshToken] = useState<string | null>(null);

  const [userName, setUserName] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [azureAdId, setAzureAdId] = useState<string | null>(null);

  /* Load tokens & user info from localStorage */
  useEffect(() => {
    setApiToken(localStorage.getItem("access_token"));
    setRefreshToken(localStorage.getItem("refresh_token"));
    setUserName(localStorage.getItem("user_name"));
    setUserEmail(localStorage.getItem("user_email"));
    setAzureAdId(localStorage.getItem("azure_ad_id"));
  }, []);

  const setTokens = (access: string | null, refresh: string | null) => {
    setApiToken(access);
    setRefreshToken(refresh);

    access
      ? localStorage.setItem("access_token", access)
      : localStorage.removeItem("access_token");

    refresh
      ? localStorage.setItem("refresh_token", refresh)
      : localStorage.removeItem("refresh_token");
  };

  const setUserInfo = (info: { name: string; email: string; azureId: string }) => {
    setUserName(info.name);
    setUserEmail(info.email);
    setAzureAdId(info.azureId);

    localStorage.setItem("user_name", info.name);
    localStorage.setItem("user_email", info.email);
    localStorage.setItem("azure_ad_id", info.azureId);
  };

  const logout = () => {
    setTokens(null, null);
    setUserInfo({ name: "", email: "", azureId: "" });
  };

  return (
    <AuthContext.Provider
      value={{
        apiToken,
        refreshToken,

        userName,
        userEmail,
        azureAdId,

        setTokens,
        setUserInfo,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
