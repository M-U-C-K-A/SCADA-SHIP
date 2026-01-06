# 🚢 Scada-Ship

> **Tactical Docker Fleet Control Center** > Une interface de monitoring haute densité inspirée des systèmes industriels (SCADA) pour piloter vos clusters Docker avec une précision chirurgicale.

---

## 👁️ La Vision

**Scada-Ship** transforme la surveillance de conteneurs en une véritable salle de contrôle. Conçu pour les petites équipes SaaS et les passionnés de Homelab, il privilégie la **densité d'information** et la **réactivité tactique** sur les tableaux de bord passifs classiques.

* **Zéro Latence :** Télémétrie en temps réel via WebSockets.
* **Look Industriel :** Une interface "FUI" (Fictional User Interface) optimisée pour la lecture sous pression.
* **Contrôle Total :** Gérez vos conteneurs et accédez au terminal sans quitter l'interface.

---

## 📸 Aperçu

| Dashboard Tactique (MVP) | Visualisation Réseau & Intelligence |
| --- | --- |
|  |  |
| *Matrice de santé et télémétrie en direct.* | *Graphe des dépendances et flux de données.* |

---

## ✨ Fonctionnalités Clés

* **Health Matrix :** Vue globale instantanée de l'état de santé de vos services (inspiré de `panel.png`).
* **Real-time Telemetry :** Graphiques haute fréquence pour le CPU, la RAM et les I/O réseau.
* **Network Intelligence :** Visualisation dynamique des liens entre vos conteneurs (inspiré de `graphes.png`).
* **Integrated Terminal :** Accès direct `sh` ou `bash` via `xterm.js`.
* **Smart Alerts :** Notifications par email basées sur des seuils de déviation industrielle.
* **Local-First :** Vos données restent chez vous dans une instance InfluxDB locale.

---

## 🚀 Démarrage Rapide

Scada-Ship est conçu pour être opérationnel en moins de 60 secondes.

### Pré-requis

* Docker & Docker Compose installé.

### Installation

1. **Clonez le dépôt :**
```bash
git clone https://github.com/votre-username/scada-ship.git
cd scada-ship

```


2. **Lancez la flotte :**
```bash
docker-compose up -d

```


3. **Accédez au tableau de bord :**
Ouvrez votre navigateur sur `http://localhost:3000`

---

## 🛠️ Stack Technique

* **Frontend :** Next.js 14 (App Router), TypeScript, Tailwind CSS.
* **UI Components :** Shadcn UI (Custom Industrial Theme).
* **Database :** InfluxDB (Time-series metrics).
* **Real-time :** WebSockets / Socket.io.
* **Terminal :** Xterm.js.

---

## 🗺️ Roadmap

* [ ] **Phase 1 :** MVP - Monitoring de base et Health Matrix.
* [ ] **Phase 2 :** Graphe réseau dynamique et Terminal interactif.
* [ ] **Phase 3 :** Système d'alerte avancé (Slack, Discord, Webhooks).
* [ ] **Phase 4 :** Support Multi-Host (agents distants via TLS).

---

## 🤝 Contribution

Les contributions sont les bienvenues ! Que ce soit pour corriger un bug, proposer une nouvelle fonctionnalité ou améliorer la documentation.

1. Forkez le projet.
2. Créez votre branche (`git checkout -b feature/AmazingFeature`).
3. Committez vos changements (`git commit -m 'Add some AmazingFeature'`).
4. Poussez sur la branche (`git push origin feature/AmazingFeature`).
5. Ouvrez une Pull Request.

---

## 📄 Licence

Distribué sous la licence MIT. Voir `LICENSE` pour plus d'informations.

---

**Développé avec passion pour les explorateurs de Docker.** *Si vous aimez ce projet, n'oubliez pas de lui donner une ⭐️ !*
