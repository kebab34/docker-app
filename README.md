# Projet Docker EPSI - Application Conteneurisée

Projet de TD sur la conteneurisation Docker : API + Base de données + Frontend

## Architecture

- **API** : Node.js/Express (port 3000)
- **Base de données** : PostgreSQL (port 5432)
- **Frontend** : HTML/CSS/JS avec Nginx (port 8080)

## Prérequis

- Docker
- Docker Compose

## Installation

1. Cloner le repository
2. Copier le fichier `.env.example` vers `.env` et ajuster les valeurs si nécessaire

## Lancement

```bash
# Démarrer tous les services
docker compose up -d

# Voir les logs
docker compose logs -f

# Arrêter les services
docker compose down
```

## Accès

- Frontend : http://localhost:8080
- API : http://localhost:3000
  - Route `/status` : Vérifier le statut de l'API
  - Route `/items` : Récupérer la liste des items

## Structure du projet

```
.
├── api/                    # Service API Node.js
│   ├── Dockerfile
│   ├── package.json
│   └── src/
├── frontend/               # Interface web
│   ├── Dockerfile
│   └── src/
├── database/               # Scripts SQL
│   └── init.sql
├── docker-compose.yml      # Orchestration
└── .env                    # Variables d'environnement
```

## Commandes utiles

```bash
# Reconstruire les images
docker compose up -d --build

# Voir l'état des conteneurs
docker compose ps

# Supprimer tout (y compris les volumes)
docker compose down -v
```
