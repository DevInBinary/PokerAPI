//player.ts

export type Role = 'customer' | 'staff' | 'admin';

export interface Player {
  id: string;
  email: string;
  /** Whether the owner proved the address to us, e.g. by using a magic link. */
  emailVerified: boolean;
  roles: Role[];
}
