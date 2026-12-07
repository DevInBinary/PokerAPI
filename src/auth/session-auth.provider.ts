
import { Injectable } from '@nestjs/common';
import { AuthenticationRegistry, SessionCookieProvider, type SessionRecord } from '@nestjs/authentication';
import type { Player } from '../players/player.js';
import { PlayersRepository } from '../players/players.repository.js';


@Injectable()
export class SessionAuth extends SessionCookieProvider<Player> {
  constructor(
    private readonly PlayersRepository: PlayersRepository,
    registry: AuthenticationRegistry,
  ) {
    super();
    // Adds this provider to the chain the guard runs for every request.
    registry.registerProvider(this);
  }

  // Called for every request with a live session cookie.
  // Returning null (the user was deleted) ends the session.
  validate(session: SessionRecord) {
    return this.PlayersRepository.findById(session.userId);
  }
}
