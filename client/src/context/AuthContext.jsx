// Import de React et des hooks.
import React, { createContext, useContext, useEffect, useState } from "react";

// Import du service auth.
import { login as apiLogin, logout as apiLogout } from "../services/auth.service";

// Création du contexte.
const AuthContext = createContext(null);

// Provider: enveloppe l'app et fournit auth partout.
export function AuthProvider({ children }) {
  // State: utilisateur connecté (ou null).
  const [user, setUser] = useState(() => {
    // On tente de lire l'utilisateur depuis localStorage.
    const saved = localStorage.getItem("user");

    // Si existe, on parse.
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return null;
      }
    }

    // Sinon null.
    return null;
  });

  // State: token (ou null).
  const [token, setToken] = useState(() => {
    return localStorage.getItem("token") || null;
  });

  // Quand user/token change, on synchronise localStorage.
  useEffect(() => {
    // Si token présent, on le stocke.
    if (token) localStorage.setItem("token", token);
    // Sinon on supprime.
    else localStorage.removeItem("token");

    // Si user présent, on le stocke.
    if (user) localStorage.setItem("user", JSON.stringify(user));
    // Sinon on supprime.
    else localStorage.removeItem("user");

    // On stocke aussi role séparément (pratique).
    if (user?.role) localStorage.setItem("role", user.role);
    else localStorage.removeItem("role");
  }, [token, user]);

  // Fonction login côté frontend.
  const login = async (email, password) => {
    // Appel backend.
    const data = await apiLogin(email, password);

    // On met le token en state.
    setToken(data.token);

    // On met l'utilisateur en state.
    setUser(data.user);

    // On retourne l'utilisateur pour la redirection.
    return data.user;
  };

  // Fonction logout côté frontend.
  const logout = () => {
    // Nettoyage localStorage.
    apiLogout();

    // Nettoyage state.
    setToken(null);
    setUser(null);
  };

  // Valeur exposée au reste de l'app.
  const value = {
    user,
    token,
    isAuthenticated: !!token,
    login,
    logout,
  };

  // Rendu du Provider.
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Hook pratique pour utiliser le contexte.
export function useAuth() {
  return useContext(AuthContext);
}
;