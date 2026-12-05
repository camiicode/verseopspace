import Hyperswarm from 'hyperswarm';
import crypto from 'node:crypto';
import b4a from 'b4a';
import { EventEmitter } from 'node:events';

export class P2PNetwork extends EventEmitter {
  private swarm: Hyperswarm;
  private currentShardTopic: Buffer | null = null;
  private peers: Set<any> = new Set();

  constructor() {
    super();
    this.swarm = new Hyperswarm();

    this.swarm.on('connection', (socket, peerInfo) => {
      this.peers.add(socket);
      this.emit('peer-count', this.peers.size);

      socket.on('data', (rawData: Buffer) => {
        try {
          const message = JSON.parse(b4a.toString(rawData, 'utf8'));
          this.emit('message', message);
        } catch {
          // Ignore malformed packets
        }
      });

      socket.on('close', () => {
        this.peers.delete(socket);
        this.emit('peer-count', this.peers.size);
      });

      socket.on('error', () => {
        this.peers.delete(socket);
      });
    });
  }

  public async joinGlobalSwarm(): Promise<void> {
    const globalTopic = crypto
      .createHash('sha256')
      .update('versemesh:v1:global')
      .digest();
    await this.swarm.join(globalTopic, { server: true, client: true }).flushed();
  }

  public async switchShard(shardId: string): Promise<void> {
    if (this.currentShardTopic) {
      await this.swarm.leave(this.currentShardTopic);
    }
    this.currentShardTopic = crypto
      .createHash('sha256')
      .update(`versemesh:v1:shard:${shardId}`)
      .digest();

    await this.swarm
      .join(this.currentShardTopic, { server: true, client: true })
      .flushed();
  }

  public broadcast(payload: object): void {
    const encoded = b4a.from(JSON.stringify(payload), 'utf8');
    for (const socket of this.peers) {
      socket.write(encoded);
    }
  }

  public async destroy(): Promise<void> {
    await this.swarm.destroy();
  }
}
