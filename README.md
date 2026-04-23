# ShoptonLogement

Plateforme de gestion locative construite en microservices. Un locataire peut chercher un logement et envoyer une demande de réservation, un propriétaire peut publier des annonces et gérer les demandes reçues, un administrateur supervise les utilisateurs.

---

## Architecture

Le projet tourne entièrement via Docker Compose. Voici comment les pièces s'assemblent :

```
Navigateur (port 5173)
       │
       ▼
  API Gateway (8082)  ←──── Eureka Service Registry (8081)
       │
       ├──▶ User Service (8083)        ──▶ PostgreSQL (user_service_db)
       ├──▶ Logement Service (8084)    ──▶ PostgreSQL (logement_service_db)
       └──▶ Reservation Service (8085) ──▶ PostgreSQL (reservation_service_db)

Tous les services publient/consomment des événements via RabbitMQ (5672)
```

L'API Gateway est le seul point d'entrée depuis le frontend. Il route les requêtes vers le bon service grâce à Eureka qui maintient la liste des instances disponibles.

---

## Les services

### Service Registry — port 8081
Serveur Eureka. Tous les autres services s'y enregistrent au démarrage. Le gateway l'interroge pour savoir où envoyer chaque requête. Pas de logique métier ici, uniquement de la découverte de services.

### API Gateway — port 8082
Point d'entrée unique. Il reçoit toutes les requêtes du frontend et les redirige selon le préfixe :
- `/user/**` → User Service
- `/logement/**` → Logement Service
- `/reservation/**` → Reservation Service

Le préfixe est retiré avant transmission (`StripPrefix=1`).

### User Service — port 8083
Gère tout ce qui touche aux comptes : inscription, connexion, profils. Un utilisateur peut avoir un ou plusieurs rôles parmi `LOCATAIRE`, `PROPRIETAIRE` et `ADMINISTRATEUR`. À la connexion, le rôle actif est sélectionné — le service vérifie qu'il est bien attribué avant de délivrer le token JWT.

Les tokens sont signés avec HMAC-SHA256 et contiennent l'email, le rôle actif et l'identifiant utilisateur.

### Logement Service — port 8084
Gère les annonces de logement. Un propriétaire peut créer une annonce (titre, description, type, ville, budget, surface). Les logements sont accessibles publiquement pour la consultation et la recherche par filtres.

### Reservation Service — port 8085
Gère le cycle de vie des demandes de réservation. Un locataire envoie une demande sur une annonce, le propriétaire peut l'accepter ou la refuser. Quand une demande est acceptée, les autres demandes en cours sur la même annonce passent automatiquement en statut `ANCIENNE`.

### RabbitMQ — ports 5672 / 15672
Messagerie asynchrone entre services. Trois queues sont actives :
- `queue.reservation.creee` — émise quand un locataire envoie une demande
- `queue.reservation.statut` — émise quand un propriétaire accepte ou refuse
- `queue.user.inscription` — émise quand un nouvel utilisateur s'inscrit

L'interface de gestion RabbitMQ est accessible sur `http://localhost:15672`.

---

## Stack technique

| Côté | Technologie |
|---|---|
| Backend | Java 21, Spring Boot 3.5, Spring Cloud 2025 |
| Frontend | React 19, Vite, React Router v7 |
| Base de données | PostgreSQL 16 |
| Sécurité | Spring Security + JWT (jjwt 0.12.5) |
| Découverte | Netflix Eureka |
| Messaging | RabbitMQ 3 |
| Conteneurisation | Docker Compose |

---

## Lancer le projet

### Prérequis
- Docker et Docker Compose installés
- Ports libres : 5173, 8081, 8082, 8083, 8084, 8085, 5672, 15672

### Première fois (ou après un reset)

```bash
docker compose down -v
docker compose up --build
```

Le `-v` supprime les volumes Docker pour repartir d'une base de données vide. Les utilisateurs de test sont recréés automatiquement via `init-sql/init.sql`.

### Relances suivantes

```bash
docker compose down
docker compose up --build
```

### Note sur le délai de démarrage

Eureka met environ 60 secondes à propager la liste des services après le démarrage. Pendant ce temps, l'API Gateway répond 503. C'est normal. Il faut attendre que tous les services affichent `Started` dans les logs, puis patienter encore une minute avant d'ouvrir le navigateur.

L'état des services peut être vérifié sur `http://localhost:8081` (dashboard Eureka).

---

## Comptes de test

Tous les comptes ont le mot de passe : `password`

| Email | Rôle |
|---|---|
| admin@shoptonlogement.com | Administrateur |
| jean.dupont@test.com | Propriétaire |
| marie.martin@test.com | Propriétaire |
| lucas.bernard@test.com | Propriétaire |
| sophie.leroy@test.com | Propriétaire |
| pierre.moreau@test.com | Propriétaire |

Pour créer un compte locataire, utiliser la page d'inscription.

---

## Fonctionnalités

### Inscription et connexion

<!-- Capture d'écran : page d'inscription avec sélection des rôles -->
![Inscription](docs/screenshots/inscription.png)

<!-- Capture d'écran : page de connexion avec sélecteur de rôle -->
![Connexion](docs/screenshots/connexion.png)

L'inscription permet de choisir un ou plusieurs rôles : locataire, propriétaire, ou les deux. À la connexion, le rôle actif est sélectionné parmi ceux attribués au compte.

---

### Recherche de logements

<!-- Capture d'écran : page /apparts avec les filtres et la liste des logements -->
![Recherche de logements](docs/screenshots/apparts.png)

Les logements peuvent être filtrés par ville, type (appartement, maison, studio…) et budget maximum.

---

### Page de détail d'un logement

<!-- Capture d'écran : page de détail d'une annonce -->
![Détail logement](docs/screenshots/detail-logement.png)

Chaque annonce dispose d'une page dédiée avec la description complète, la surface, le prix et la disponibilité. Un locataire connecté peut y faire une demande de réservation directement.

---

### Demande de réservation

<!-- Capture d'écran : modal de réservation avec les dates -->
![Réservation](docs/screenshots/reservation.png)
![Réservation](docs/screenshots/reservation2.png)
Le locataire sélectionne des dates de début et de fin. La demande est transmise au propriétaire de l'annonce.

---

### Tableau de bord locataire

<!-- Capture d'écran : tableau de bord avec le suivi des demandes -->
![Tableau de bord locataire](docs/screenshots/dashboard-locataire.png)

Récapitulatif de toutes les demandes envoyées avec leur statut : en attente, acceptée, refusée.

---

### Tableau de bord propriétaire

<!-- Capture d'écran : tableau de bord propriétaire avec les demandes reçues -->
![Tableau de bord propriétaire](docs/screenshots/dashboard-proprietaire.png)

<!-- Capture d'écran : formulaire de création d'une nouvelle annonce -->
![Nouvelle annonce](docs/screenshots/nouvelle-annonce.png)

Le propriétaire visualise toutes les demandes reçues sur ses annonces, avec le nom du demandeur. Il peut accepter ou refuser chaque demande, et publier de nouvelles annonces.

---

### Tableau de bord administrateur

<!-- Capture d'écran : liste des utilisateurs -->
![Tableau de bord admin](docs/screenshots/dashboard-admin.png)

Vue d'ensemble de tous les comptes enregistrés sur la plateforme.

---

### Messagerie asynchrone (RabbitMQ)

<!-- Capture d'écran : interface RabbitMQ sur localhost:15672 avec les queues actives -->
![RabbitMQ](docs/screenshots/rabbitmq.png)

Chaque action importante (nouvelle inscription, demande de réservation, changement de statut) déclenche un message dans RabbitMQ. Les services consomment ces événements de manière indépendante, ce qui découple les traitements et prépare le terrain pour de futures notifications.

---

## Structure du projet

```
Projet/
├── docker-compose.yml
├── init-sql/
│   └── init.sql                         # Données initiales
├── shoptonlogement-service-registry/    # Eureka
├── shoptonlogement-api-gateway/         # Gateway
├── shoptonlogement-user-service/        # Comptes & auth
├── shoptonlogement-logement-service/    # Annonces
├── shoptonlogement-reservation/         # Réservations
└── shoptonlogement-sara_tchinda/        # Frontend React
    └── src/main/frontend/
        └── pages/
            ├── Accueil.jsx
            ├── Apparts.jsx
            ├── DetailLogement.jsx
            ├── Inscription.jsx
            ├── Connexion.jsx
            └── TableauDeBord.jsx
```
