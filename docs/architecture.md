### Schéma Global du Flux

1. **Extraction :** Un agent léger (Scada-Collector) écoute le socket Docker local (`/var/run/docker.sock`).
2. **Ingestion :** Les métriques sont envoyées toutes les 500ms vers un serveur API Next.js.
3. **Stockage :** Les données sont archivées dans **InfluxDB** (Bucket : `metrics_raw`) pour l'historique.
4. **Diffusion :** Les données "chaudes" sont streamées vers l'UI via **WebSockets** (Socket.io ou Fastify-WS).

### Structure des Données (InfluxDB)

* **Measurement :** `container_stats`
* **Tags :** `container_id`, `container_name`, `cluster_id`.
* **Fields :** `cpu_usage_pct`, `memory_usage_bytes`, `net_io_rx`, `net_io_tx`.

### Sécurité & Isolation

* L'interface tourne dans son propre réseau Docker isolé.
* Accès au socket Docker en lecture seule (`ro`) pour les métriques, et accès écriture (`rw`) uniquement pour le module d'opérations (Start/Stop).
