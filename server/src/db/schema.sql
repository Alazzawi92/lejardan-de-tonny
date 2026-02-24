-- Création de la base si elle n'existe pas.
CREATE DATABASE IF NOT EXISTS stock_platform
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

-- Utilisation de la base.
USE stock_platform;

-- Table des utilisateurs.
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(190) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('ADMIN','VENDEUR','MAGASIN') NOT NULL,
  store_id INT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table des magasins.
CREATE TABLE IF NOT EXISTS stores (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(190) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table des produits (catalogue global).
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(190) NOT NULL,
  unit ENUM('kg','pièce','botte','lot') NOT NULL DEFAULT 'kg',
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Relation: produits autorisés par magasin + prix.
CREATE TABLE IF NOT EXISTS store_products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  store_id INT NOT NULL,
  product_id INT NOT NULL,
  enabled BOOLEAN NOT NULL DEFAULT TRUE,
  price DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  UNIQUE KEY uniq_store_product (store_id, product_id),
  CONSTRAINT fk_sp_store FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE CASCADE,
  CONSTRAINT fk_sp_product FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Stocks hebdomadaires: une ligne par produit pour un magasin et une semaine.
CREATE TABLE IF NOT EXISTS weekly_stocks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  store_id INT NOT NULL,
  product_id INT NOT NULL,
  year INT NOT NULL,
  week INT NOT NULL,
  qty DECIMAL(10,2) NOT NULL DEFAULT 0,
  status ENUM('NOT_STARTED','IN_PROGRESS','SUBMITTED') NOT NULL DEFAULT 'NOT_STARTED',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uniq_week_stock (store_id, product_id, year, week),
  CONSTRAINT fk_ws_store FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE CASCADE,
  CONSTRAINT fk_ws_product FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Lien user.store_id -> stores.id (après création stores).
ALTER TABLE users
  ADD CONSTRAINT fk_users_store
  FOREIGN KEY (store_id) REFERENCES stores(id)
  ON DELETE SET NULL;
