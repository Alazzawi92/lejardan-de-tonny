// Définition centralisée des liens de navigation par rôle.
// But: afficher uniquement les liens autorisés pour éviter la confusion UX.

export const NAV_LINKS = {
  ADMIN: [
    { label: "Profil", to: "/profile" },
    { label: "Produits", to: "/admin/products" },
    { label: "Magasins", to: "/admin/stores" },
    { label: "Utilisateurs", to: "/admin/users" },
  ],

  VENDEUR: [
    { label: "Profil", to: "/profile" },
    { label: "Dashboard", to: "/vendeur/dashboard" },
    { label: "Stocks", to: "/vendeur/store/stocks" },
    { label: "Produits", to: "/vendeur/store/products" },
  ],

  MAGASIN: [
    { label: "Profil", to: "/profile" },
    { label: "Saisie", to: "/magasin/stocks" },
    { label: "Historique", to: "/magasin/history" },
  ],
};
