# Contributing to VerseMesh

Thank you for helping build an open, community-owned tool for Star Citizen!

## Development Setup
1. **Prerequisites:** Node.js v20+ and Git.
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Testing Two P2P Nodes Locally:**
   You can run two separate instances on the same machine to test shard discovery and contract syncing:
   ```bash
   # Terminal 1 (Node A)
   USER_DATA_DIR=./tmp/nodeA npm run dev

   # Terminal 2 (Node B)
   USER_DATA_DIR=./tmp/nodeB npm run dev
   ```

## Areas Where We Need Help
* **`src/main/logWatcher.ts`:** Updating regex patterns across Star Citizen patches (`LIVE` / `PTU`) for Shard IDs, ship boarding, quantum jumps, and combat kills.
* **OCR Mining Scanner:** Adding Windows native OCR / Tesseract support to auto-capture rock mass and mineral percentages.
* **Localization (`i18n`):** Translating UI strings (English, Spanish, German, French, Portuguese).

## Security & Anti-Cheat Rule
**PRs that read process memory, inject DLLs, or automate game inputs (macros) will be immediately rejected.** All telemetry must come strictly from `Game.log`, user input, or passive screen capture.
