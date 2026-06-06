import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import api from "../utils/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser =
      localStorage.getItem("rateit_user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    setLoading(false);
  }, []);

  const login = async (
    email,
    password
  ) => {
    const { data } =
      await api.post("/auth/login", {
        email,
        password,
      });

    localStorage.setItem(
      "rateit_token",
      data.token
    );

    localStorage.setItem(
      "rateit_user",
      JSON.stringify(data.user)
    );

    setUser(data.user);

    return data.user;
  };

  const logout = () => {
    localStorage.removeItem(
      "rateit_token"
    );

    localStorage.removeItem(
      "rateit_user"
    );

    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);