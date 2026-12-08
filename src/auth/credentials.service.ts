//credentials.service.ts

import { ConflictException, Injectable } from '@nestjs/common';
import { PasswordHasher } from '@nestjs/authentication';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Player, Player as PlayerEntity} from '../entities/player.entity';
import { PlayersService } from '../players/players.service';


@Injectable()
export class CredentialsService {
  constructor(
    private readonly passwordHasher: PasswordHasher,
    private readonly playerService: PlayersService
  ) {}

  async register(email: string, password: string): Promise<Player> {
    if (await this.playerService.findByEmail(email)) {
      throw new ConflictException('Email already registered');
    }
    // The address is unverified: anyone can type any email into a sign-up form.
    return this.playerService.create(email, await this.passwordHasher.hash(password));
  }

  /** The user, or `null` when the email or the password is wrong. */
  async verify(email: string, password: string): Promise<Player | null> {
    const found = await this.playerService.findCredentials(email);
    // With no account (or no password), verify() checks a dummy hash, so the
    // response time does not reveal which emails are registered.
    const valid = await this.passwordHasher.verify(password, found?.password);
    if (!valid || !found?.password) {
      return null;
    }
    // The cost settings changed since this hash was stored: upgrade it now,
    // while we have the plaintext.
    if (this.passwordHasher.needsRehash(found.password)) {
      await this.playerService.updatePasswordHash(found.id, await this.passwordHasher.hash(password));
    }
    return found;
  }
}
