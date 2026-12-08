//session-auth.provider.ts

import { Injectable } from '@nestjs/common';
import { AuthenticationRegistry, SessionCookieProvider, type SessionRecord } from '@nestjs/authentication';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PlayersService } from '../players/players.service.js';
import { Player } from '../entities/player.entity.js';



@Injectable()
export class SessionAuth extends SessionCookieProvider<Player> {
  constructor(
    registry: AuthenticationRegistry,
    private readonly playerService:PlayersService
  ) {
    super();
    // Adds this provider to the chain the guard runs for every request.
    registry.registerProvider(this);
  }

  // Called for every request with a live session cookie.
  // Returning null (the user was deleted) ends the session.
  validate(session: SessionRecord) {
    return this.playerService.getOne(Number(session.userId));
  }
}
