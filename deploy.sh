#!/bin/bash

echo "🚀 Déploiement de l'application Docker..."

echo "📦 Arrêt des conteneurs existants..."
docker compose down

echo "🔨 Construction des images..."
docker compose build

echo "✅ Vérification de la configuration..."
docker compose config > /dev/null

echo "🚀 Démarrage des services..."
docker compose up -d

sleep 5

echo "📊 Statut des services:"
docker compose ps

echo "✅ Déploiement terminé!"
echo "Frontend: http://localhost:8080"
echo "API: http://localhost:3000"
