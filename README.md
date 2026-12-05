# VerseOpspace 🛰️

**Decentralized, server-less P2P Overlay & Tactical Network for Star Citizen.**

VerseMesh connects Star Citizen players in real time using a peer-to-peer DHT swarm (`Hyperswarm`)—requiring **zero central servers**, **zero subscriptions**, and **zero game memory injection**. By safely parsing your local `Game.log` (read-only) and optional screen OCR, VerseMesh groups players by their exact physical game server (`Shard ID`) to enable live community workflows.

## ✨ Core Features
* **Shard-Aware P2P Contracts:** Post and accept player-to-player jobs (heavy cargo transport, medical rescue, MOLE crew, refueling) filtered by your live `Shard ID` or globally, backed by cryptographic peer-signed reputation receipts.
* **Live Mining Heatmaps:** Share high-value rock scans (Quantanium, Bexalite, Taranite) with your current shard using ephemeral TTL data so nearby miners can team up.
* **Symmetric "Hardcore PvP" Intel:** Opt-in tactical warfare. Complete community contracts to earn **Intel Credits**, then spend them to triangulate or scan other opted-in PvP players—while exposing your own telemetry to counter-scans.
* **100% EAC Safe & Open Source:** Strictly reads `Game.log` as plain text and uses standard Windows transparent overlays. Never touches `StarCitizen.exe` memory.

## 🚀 Quick Start
```bash
git clone https://github.com
cd versemesh
npm install
npm run dev
```

## 🛠️ Tech Stack
* **Desktop & Overlay:** Electron + TypeScript + React + Tailwind CSS
* **P2P Networking:** Hyperswarm (BitTorrent-style Kademlia DHT + UDP Hole Punching)
* **Cryptography:** Node.js native `crypto` (`Ed25519` signatures for anti-spoofing & trustless reputation)

## 🤝 Contributing
We welcome developers, UI/UX designers, and Star Citizen telemetry researchers! Read [CONTRIBUTING.md](CONTRIBUTING.md) and [PROTOCOL.md](PROTOCOL.md) to get started.

## 📄 License
Licensed under the **GNU GPLv3** — free forever for the entire Verse.
