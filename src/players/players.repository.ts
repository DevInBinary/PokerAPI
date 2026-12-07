import { randomUUID } from 'node:crypto';
import { Injectable } from '@nestjs/common';
import type { Player } from './player.js';

interface PlayerRow extends Player {
  passwordHash: string | null;
}

/**
 * In-memory stand-in for your data layer (Prisma, Drizzle, TypeORM, ...).
 * Only `Player` objects leave this class: password hashes stay inside.
 */
@Injectable()
export class PlayersRepository {
  private readonly rows = new Map<string, PlayerRow>([]);

  async create(
    email: string,
    { passwordHash = null, emailVerified = false }: { passwordHash?: string | null; emailVerified?: boolean } = {},
  ): Promise<Player> {
    const row: PlayerRow = { id: randomUUID(), email: normalize(email), emailVerified, roles: ['customer'], passwordHash };
    this.rows.set(row.id, row);
    return toPlayer(row);
  }

  async findById(id: string): Promise<Player | null> {
    const row = this.rows.get(id);
    return row ? toPlayer(row) : null;
  }

  async findByEmail(email: string): Promise<Player | null> {
    const row = this.findRow(email);
    return row ? toPlayer(row) : null;
  }

  /** For password sign-in only. */
  async findCredentials(email: string): Promise<{ user: Player; passwordHash: string | null } | null> {
    const row = this.findRow(email);
    return row ? { user: toPlayer(row), passwordHash: row.passwordHash } : null;
  }

  async updatePasswordHash(id: string, passwordHash: string): Promise<void> {
    const row = this.rows.get(id);
    if (row) {
      row.passwordHash = passwordHash;
    }
  }

  async updateEmail(id: string, email: string): Promise<Player | null> {
    const row = this.rows.get(id);
    if (!row) {
      return null;
    }
    row.email = normalize(email);
    row.emailVerified = false; // nobody has proven the new address yet
    return toPlayer(row);
  }

  private findRow(email: string) {
    const normalized = normalize(email);
    return [...this.rows.values()].find((row) => row.email === normalized);
  }
}

// As the package passes addresses to handlers: an accent typed as two code points matches the stored one.
const normalize = (email: string) => email.trim().normalize('NFC').toLowerCase();
const toPlayer = ({ id, email, emailVerified, roles }: PlayerRow): Player => ({ id, email, emailVerified, roles: [...roles] });
