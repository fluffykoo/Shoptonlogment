CREATE DATABASE user_service_db;
CREATE DATABASE logement_service_db;
CREATE DATABASE reservation_service_db;

\c user_service_db;

CREATE TABLE IF NOT EXISTS users (
    id       BIGSERIAL    PRIMARY KEY,
    email    VARCHAR(255) NOT NULL UNIQUE,
    nom      VARCHAR(255) NOT NULL,
    prenom   VARCHAR(255) NOT NULL,
    password VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS users_roles (
    user_id BIGINT      NOT NULL REFERENCES users(id),
    role    VARCHAR(50) NOT NULL
);

INSERT INTO users (email, nom, prenom, password) VALUES
('admin@shoptonlogement.com',  'Admin',   'Super',  '$2a$10$vFp6Qzhke7KbQDHjk5Q.UOBUlMrwxVc/nYIFaySd/9WT3k/i5UhiG'),
('jean.dupont@test.com',       'Dupont',  'Jean',   '$2a$10$vFp6Qzhke7KbQDHjk5Q.UOBUlMrwxVc/nYIFaySd/9WT3k/i5UhiG'),
('marie.martin@test.com',      'Martin',  'Marie',  '$2a$10$vFp6Qzhke7KbQDHjk5Q.UOBUlMrwxVc/nYIFaySd/9WT3k/i5UhiG'),
('lucas.bernard@test.com',     'Bernard', 'Lucas',  '$2a$10$vFp6Qzhke7KbQDHjk5Q.UOBUlMrwxVc/nYIFaySd/9WT3k/i5UhiG'),
('sophie.leroy@test.com',      'Leroy',   'Sophie', '$2a$10$vFp6Qzhke7KbQDHjk5Q.UOBUlMrwxVc/nYIFaySd/9WT3k/i5UhiG'),
('pierre.moreau@test.com',     'Moreau',  'Pierre', '$2a$10$vFp6Qzhke7KbQDHjk5Q.UOBUlMrwxVc/nYIFaySd/9WT3k/i5UhiG');

INSERT INTO users_roles (user_id, role) VALUES
(1, 'ADMINISTRATEUR'),
(2, 'PROPRIETAIRE'),
(3, 'PROPRIETAIRE'),
(4, 'PROPRIETAIRE'),
(5, 'PROPRIETAIRE'),
(6, 'PROPRIETAIRE');
