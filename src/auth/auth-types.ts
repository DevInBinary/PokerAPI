import { Player } from '../entities/player.entity';

// Indique au paquet notre type d'utilisateur : @CurrentUser('id') est alors typé.
declare module '@nestjs/authentication' {
  interface AuthenticationTypes {
    user: Player;
    refreshTokens: false;
  }
}
