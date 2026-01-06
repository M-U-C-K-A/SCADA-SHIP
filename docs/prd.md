# Scada-Ship Product Requirements Document (PRD)

| Metadata | Details |
| :--- | :--- |
| **Title** | Scada-Ship PRD |
| **Version** | 1.0 |
| **Status** | Draft |
| **Author** | Sarah (Product Owner) |
| **Date** | 2026-01-06 |

## 1. Goals and Background Context

### Goals
- **Active Control**: Enable users to not just monitor but actively manage (Start/Stop/Restart) Docker containers from a centralized interface.
- **High-Fidelity Monitoring**: Provide real-time, high-precision telemetry (CPU, RAM, Network) with millisecond latency.
- **"Zero-Config" Deployment**: Ensure the entire stack (UI, Agent, DB) can be launched instantly via a single `docker-compose up` command.
- **Industrial Aesthetic**: Deliver a "Dark Industrial" / "FUI" (Fictional User Interface) experience optimized for permanent display on monitoring screens.
- **Target Audience**: Empower SaaS startups (approx. 10 employees) and Homelab power users with professional-grade infrastructure visibility.

### Background Context
Small-scale infrastructures often rely on disjointed tools: simple passive dashboards for metrics (like Portainer or basic Grafana) and CLI for management. There is a lack of unified "Command & Control" interfaces that combine visual clarity with active operational capabilities for Docker environments. Scada-Ship aims to bridge this gap by providing a "Tactical" dashboard that looks and feels like a mission-critical SCADA system, ensuring operators have immediate situational awareness and control.

### Change Log
| Date | Version | Description | Author |
| :--- | :--- | :--- | :--- |
| 2026-01-06 | 1.0 | Initial Draft based on user requirements | Sarah |

---

## 2. Requirements

### Functional Requirements
- **FR1 - Tactical Dashboard**: Display a "Health Matrix" and real-time telemetry (CPU, RAM, Network usage) for all monitored containers.
- **FR2 - Operations Center**: Visualize container dependencies via a Network Graph and provide direct control actions (Start, Stop, Restart).
- **FR3 - Integrated Terminal**: Provide a web-based interactive terminal to execute commands inside containers without leaving the interface.
- **FR4 - Alerting System**: Allow configuration of critical thresholds (e.g., CPU > 90%) and send automatic email notifications when triggered.
- **FR5 - Data Persistence**: Store historical performance data locally for trend analysis.

### Non-Functional Requirements
- **NFR1 - Real-Time Performance**: Use WebSockets to ensure telemetry updates occur with millisecond latency.
- **NFR2 - Data Privacy**: All data must be stored locally (InfluxDB); no external cloud telemetry.
- **NFR3 - Ease of Deployment**: The system must be deployable via a single `docker-compose.yml` file ("Zero-Config").
- **NFR4 - Desktop Optimization**: The UI is designed effectively for Desktop resolutions (1080p+), intended for "Always-On" monitoring displays.

---

## 3. User Interface Design Goals

### Overall UX Vision
The design follows a **"Dark Industrial"** or **"FUI" (Fictional User Interface)** aesthetic. It should feel like a piece of high-tech machinery: precise, high-contrast, and information-dense but organized.
- **Reference Imageries**:
  - `reference/panel.jpg` (Tactical Dashboard layout)
  - `reference/graphes.jpg` (Network Graph & System Intelligence)

### Key Styling
- **Color Palette**:
  - **Green**: Nominal / Healthy / Active
  - **Orange**: Warning / Deviation / Loading
  - **Red**: Critical / Alarm / Error
  - **Backgrounds**: Deep blacks and dark greys (#0a0a0a, #111111) to reduce eye strain on always-on displays.
- **Typography**: Monospaced fonts (e.g., JetBrains Mono, Fira Code) for all data points to reinforce the technical/industrial feel.

---

## 4. Technical Assumptions

### Technology Stack
- **Frontend**: Next.js (App Router) with TypeScript.
- **UI Library**: Shadcn UI (for accessible primitives) + Tailwind CSS (customized for FUI styling).
- **Backend / Agent**: Node.js (integrated in Next.js API routes) or specific lightweight agent (if needed within the Monorepo).
- **Database**: InfluxDB (Local Docker container) for time-series data.
- **Communication**: WebSockets (e.g., Socket.io or distinct WS server) for real-time streams.
- **Deployment**: Docker Compose.

### Repository Structure
- **Monorepo**: Contains both the web interface and the data collection agent code to simplify versioning and deployment.

---

## 5. Epic List

### Epic 1: Foundation & "Zero-Config" Architecture
**Goal**: Establish the Monorepo, Docker Compose environment with InfluxDB, and the basic Next.js application skeleton.
- Setup Monorepo structure.
- Configure Docker Compose with Next.js, InfluxDB.
- Initialize Next.js project with TypeScript, Tailwind, and Shadcn UI.
- Implement basic "FUI" theme layout (Fonts, Colors).

### Epic 2: Data Collection Agent & Telemetry
**Goal**: Build the backend agent to harvest Docker stats and stream them.
- Implement Docker Socket listener to fetch container stats (CPU, RAM).
- Setup InfluxDB schema/buckets.
- Implement WebSocket server for real-time data broadcasting.
- Store historical data in InfluxDB.

### Epic 3: Tactical Dashboard (UI Implementation)
**Goal**: Create the main visual interface for monitoring.
- Implement "Health Matrix" widget.
- Build real-time charts (CPU/RAM over time) using live WebSocket data.
- Apply strictly "Dark Industrial" styling to all widgets.

### Epic 4: Operations Center & Control
**Goal**: Add interactivity and relationship visualization.
- Implement Network Graph visualization (nodes = containers, edges = networks).
- Add Start/Stop/Restart control buttons with backend integration.
- Implement web-based Terminal overlay (connecting to container exec).

### Epic 5: Alerting & Notifications
**Goal**: Implement the safety layer.
- Create UI for configuring threshold rules (e.g., "Warn if CPU > 80% for 5 mins").
- Implement backend monitoring logic to check thresholds.
- Setup Email notification service (SMTP).
