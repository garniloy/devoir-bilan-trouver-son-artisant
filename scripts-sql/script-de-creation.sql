CREATE DATABASE IF NOT EXISTS trouve_ton_artisan;
USE trouve_ton_artisan;

-- Table categorie
CREATE TABLE categorie (
    id_categorie INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL
);

-- Table specialite
CREATE TABLE specialite (
    id_specialite INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    id_categorie INT NOT NULL,
    FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie)
);

-- Table artisan
CREATE TABLE artisan (
    id_artisan INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(150) NOT NULL,
    note FLOAT CHECK (note >= 0 AND note <= 5),
    localisation VARCHAR(100),
    description TEXT,
    email VARCHAR(150) UNIQUE,
    site_web VARCHAR(255),
    image VARCHAR(255),
    id_specialite INT NOT NULL,
    top_artisan BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (id_specialite) REFERENCES specialite(id_specialite)
);`
