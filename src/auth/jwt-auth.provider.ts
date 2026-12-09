import { Injectable } from '@nestjs/common';
import {
  AuthenticationRegistry,
  JwtBearerProvider,
  type JwtClaims,
} from '@nestjs/authentication';
import { PlayersService } from '../players/players.service.js';
import { Player } from '../entities/player.entity';

@Injectable()
export class JwtAuth extends JwtBearerProvider<Player> {
  constructor(
    private readonly playersService: PlayersService,
    registry: AuthenticationRegistry,
  ) {
    // The key, issuer and audience come from the `accessToken` options.
    super({ realm: 'store' });
    // Second in the chain, after SessionAuth (order 0).
    registry.registerProvider(this, { order: 1 });
  }

  // Called after the signature and claims checked out.
  // Returning null (the user was deleted) rejects the token.
  validate({ sub }: JwtClaims) {
    return sub ? this.playersService.getOne(Number(sub)) : null;
  }
}
