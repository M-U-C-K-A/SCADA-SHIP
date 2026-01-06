### Phase 1 : Fondations (MVP) - *En cours*

* [ ] Setup du Monorepo Next.js + Shadcn UI.
* [ ] Déploiement du conteneur InfluxDB local.
* [ ] Création du tableau de bord "Tactical" (inspiré de `panel.png`).
* [ ] Commandes de base : Start, Stop, Restart via l'UI.

### Phase 2 : Intelligence & Réseaux

* [ ] Implémentation du **Graphe de Dépendances** (inspiré de `graphes.png`) montrant les liens `links` et `networks` Docker.
* [ ] Terminal interactif intégré (`xterm.js`).
* [ ] Système de logs centralisé avec recherche plein texte.

### Phase 3 : Alertes & Escalade

* [ ] Configuration de seuils (ex: Alerte si CPU > 90% pendant 5 min).
* [ ] Notifications : Email (SMTP), Slack Webhooks, et Discord.
* [ ] Mode "Multi-Host" : Possibilité de connecter des agents distants via TLS.

### Phase 4 : Analyse Prédictive (V2)

* [ ] Analyse des tendances historiques pour prédire la saturation disque.
* [ ] Export de rapports PDF de disponibilité (Uptime).

---

### Prochaine étape suggérée

Souhaitez-vous que je génère le **Fichier de Configuration Docker Compose** (`docker-compose.yml`) qui permettrait de lancer Scada-Ship et InfluxDB d'un seul coup ?
