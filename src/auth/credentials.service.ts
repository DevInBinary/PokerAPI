
import { ConflictException, Injectable } from '@nestjs/common';
import { PasswordHasher } from '@nestjs/authentication';
import { PlayersRepository } from '../players/players.repository';
import { Player } from '../players/player';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Player as PlayerEntity} from '../entities/player.entity';


@Injectable()
export class CredentialsService {
  constructor(
    private readonly playersRepository: PlayersRepository,
    private readonly passwordHasher: PasswordHasher,
    @InjectRepository(PlayerEntity) private repo : Repository<PlayerEntity>
  ) {}

  async register(email: string, password: string): Promise<Player> {
    if (await this.playersRepository.findByEmail(email)) {
      throw new ConflictException('Email already registered');
    }
    // The address is unverified: anyone can type any email into a sign-up form.
    return this.playersRepository.create(email, { passwordHash: await this.passwordHasher.hash(password) });
  }

  /** The user, or `null` when the email or the password is wrong. */
  async verify(email: string, password: string): Promise<Player | null> {
    const found = await this.playersRepository.findCredentials(email);
    // With no account (or no password), verify() checks a dummy hash, so the
    // response time does not reveal which emails are registered.
    const valid = await this.passwordHasher.verify(password, found?.passwordHash);
    if (!valid || !found?.passwordHash) {
      return null;
    }
    // The cost settings changed since this hash was stored: upgrade it now,
    // while we have the plaintext.
    if (this.passwordHasher.needsRehash(found.passwordHash)) {
      await this.playersRepository.updatePasswordHash(found.user.id, await this.passwordHasher.hash(password));
    }
    return found.user;
  }

  async create(email: string, password: string): Promise<PlayerEntity> {
    const player = this.repo.create({email: email, password: password})
    return this.repo.save(player)
  }
}
