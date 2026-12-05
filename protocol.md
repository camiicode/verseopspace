# VerseMesh P2P Wire Protocol (v0.1.0-draft)

VerseMesh operates without central databases. All state is ephemeral or stored locally as cryptographically signed receipts.

## 1. Swarm Discovery (Topics)
Nodes join two Hyperswarm topics (32-byte SHA-256 hashes):
1. **Global Topic:** `SHA256("versemesh:v1:global")` — Used for cross-shard contracts (players can add each other as RSI friends to join the same server).
2. **Shard Topic:** `SHA256("versemesh:v1:shard:" + shardId)` — Used for live shard-specific mining heatmaps, local SOS beacons, and Hardcore PvP scans.

## 2. Message Envelope
Every JSON packet transmitted over a Hyperswarm socket must follow this envelope:

```json
{
  "version": 1,
  "type": "CONTRACT_POST | MINING_PING | INTEL_SCAN | INTEL_RESPONSE | CONTRACT_RECEIPT",
  "timestamp": 1796457960000,
  "senderPubKey": "<hex_ed25519_public_key>",
  "rsiHandle": "CitizenName",
  "shardId": "pub-use1b-sc-alpha-...",
  "payload": {},
  "signature": "<hex_ed25519_signature_of_canonical_payload>"
}
```

## 3. Trustless Reputation & Intel Credits (`CONTRACT_RECEIPT`)
Because there is no central database, reputation and Intel Credits are proven via **Web-of-Trust Receipts**:
1. When a P2P contract finishes, both the **Client** and the **Contractor** sign a `CONTRACT_RECEIPT` containing the contract hash, aUEC value, rating (`1-5`), and both public keys.
2. Each user stores their received dual-signed receipts locally.
3. To prove reputation or spend **Intel Credits** on a `INTEL_SCAN`, the sender attaches the hash/proof of valid peer-signed receipts. Receiving nodes verify the `Ed25519` signatures mathematically in <1ms.
