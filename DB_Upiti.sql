 -- Brisanje stare baze i kreiranje nove
DROP DATABASE IF EXISTS default_db;
CREATE DATABASE default_db;
USE default_db;

-- 1️⃣ Tabela za korisnike
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    korisnickoIme VARCHAR(50) UNIQUE NOT NULL,
    uloga ENUM('USER','ADMIN') NOT NULL,
    lozinka VARCHAR(500) NOT NULL
);

-- Inicijalni admin
INSERT INTO users (korisnickoIme, uloga, lozinka)
VALUES ('admin', 'ADMIN', '$2a$10$D9bQ0hfhX2fT8PqH5xj1P.HzUpo1nQeB0sL7hZpxcGZyQHkPSlf9S');

-- Test korisnik
INSERT INTO users (korisnickoIme, uloga, lozinka)
VALUES ('testuser', 'USER', '$2a$10$D9bQ0hfhX2fT8PqH5xj1P.HzUpo1nQeB0sL7hZpxcGZyQHkPSlf9S');

-- 2️⃣ Tabela za žanrove
CREATE TABLE genres (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL
);

INSERT INTO genres (name) VALUES 
('Action'), ('Sci-Fi'), ('Comedy'), ('Drama'), ('Thriller');

-- 3️⃣ Tabela za sadržaje (filmove/serije)
CREATE TABLE contents (
    id INT AUTO_INCREMENT PRIMARY KEY,
    type ENUM('movie', 'series') NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    release_date DATE,
    cover_url VARCHAR(1000),
    genre_id INT,
    created_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (genre_id) REFERENCES genres(id) ON DELETE SET NULL,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
);

CREATE INDEX idx_contents_title ON contents(title);
CREATE INDEX idx_contents_genre ON contents(genre_id);

-- 4️⃣ Tabela za epizode serija
CREATE TABLE episodes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    content_id INT NOT NULL,
    season INT NOT NULL,
    episode_number INT NOT NULL,
    title VARCHAR(255),
    description TEXT,
    cover_url VARCHAR(1000),
    FOREIGN KEY (content_id) REFERENCES contents(id) ON DELETE CASCADE
);

-- 5️⃣ Tabela za ocene
CREATE TABLE ratings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    content_id INT NOT NULL,
    score TINYINT NOT NULL CHECK (score >= 1 AND score <= 10),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY ux_user_content (user_id, content_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (content_id) REFERENCES contents(id) ON DELETE CASCADE
);

CREATE INDEX idx_ratings_content ON ratings(content_id);

-- 6️⃣ Tabela za zanimljivosti (trivia)
CREATE TABLE trivias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    content_id INT NOT NULL,
    text TEXT NOT NULL,
    FOREIGN KEY (content_id) REFERENCES contents(id) ON DELETE CASCADE
);

-- 7️⃣ Popunjavanje sadržaja sa slikama iz public/images
INSERT INTO contents (type, title, description, cover_url, genre_id, created_by) VALUES
('movie', 'Batman', 'Batman se bori protiv kriminalaca u Gothamu.', '/images/Batman_Infobox.jpg', 1, 1),
('movie', 'Inception', 'Dom Cobb je lopov sa sposobnošću da ulazi u snove i krade tajne.', '/images/Inception_ver3.jpg', 2, 1),
('movie', 'The Dark Knight', 'Batman se suočava sa Jokerom u epskoj borbi za Gotham.', '/images/The_Dark_Knight.jpg', 1, 1),
('movie', 'Interstellar', 'Tim istražuje svemir kako bi spasili čovečanstvo.', '/images/Interstellar_film_poster.jpg', 2, 1),
('movie', 'The Matrix', 'Neo otkriva stvarnost simuliranog sveta.', '/images/the-matrix-1999-the-matrix-movie-poster-keanu-reeves-2K4TMJ5.jpg', 2, 1),
('movie', 'Gladiator', 'Rimski general postaje borac za pravdu.', '/images/Gladiator_ver1.jpg', 1, 1),
('movie', 'The Shawshank Redemption', 'Priča o nadi i prijateljstvu u zatvoru.', '/images/ShawshankRedemptionMoviePoster.jpg', 4, 1),
('movie', 'Forrest Gump', 'Neobična životna priča Forresta Gumpa.', '/images/Forrest_Gump_poster.jpg', 4, 1),
('movie', 'The Godfather', 'Priča o porodici Corleone i mafiji.', '/images/Godfather_ver1.jpg', 4, 1),
('series', 'Friends', 'Grupa prijatelja kroz zabavne avanture.', '/images/Friends_logo.svg', 3, 1),
('series', 'Breaking Bad', 'Profesor hemije postaje producent metamfetamina.', '/images/Breaking_Bad_title_card.png', 5, 1),
('series', 'Stranger Things', 'Deca otkrivaju tajne u svom malom gradu.', '/images/Stranger-Things-Logo.png', 5, 1)