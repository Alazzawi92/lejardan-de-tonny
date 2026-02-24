import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("admin@demo.com");
  const [password, setPassword] = useState("Admin123!");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const loggedUser = await login(email, password);

      if (loggedUser.role === "ADMIN") navigate("/admin/products");
      else if (loggedUser.role === "VENDEUR") navigate("/vendeur/dashboard");
      else if (loggedUser.role === "MAGASIN") navigate("/magasin/stocks");
      else navigate("/profile");
    } catch (error) {
      setError("Identifiants invalides");
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h1 style={{ textAlign: "center" }}>Connexion</h1>

      <form onSubmit={handleSubmit} style={{ maxWidth: 520, margin: "0 auto" }}>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          style={{ width: "100%", padding: 10, marginBottom: 10 }}
        />
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Mot de passe"
          type="password"
          style={{ width: "100%", padding: 10, marginBottom: 10 }}
        />
        <button style={{ width: "100%", padding: 10 }}>Se connecter</button>

        {error && <p style={{ color: "red", marginTop: 10 }}>{error}</p>}
      </form>
    </div>
  );
}
