
import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller.js';
import { CredentialsService } from './credentials.service.js';
import { SessionAuth } from '../auth/session-auth.provider.js';
import { PlayersModule } from '../players/players.module.js';

@Module({
  imports: [PlayersModule],
  controllers: [AuthController],
  providers: [SessionAuth, CredentialsService],
})
export class AuthModule {}
