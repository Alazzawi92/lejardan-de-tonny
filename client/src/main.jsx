import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App.jsx";
import "./index.css";

// ✅ Import du Provider d'authentification
import { AuthProvider } from "./context/AuthContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* ✅ Le Router doit être au-dessus de App */}
    <BrowserRouter>
      {/* ✅ Le Provider doit être au-dessus de Layout/App pour que useAuth() fonctionne */}
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
