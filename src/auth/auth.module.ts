//auth.module.ts

import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller.js';
import { CredentialsService } from './credentials.service.js';
import { SessionAuth } from '../auth/session-auth.provider.js';
import { PlayersModule } from '../players/players.module.js';
import { Player } from '../entities/player.entity.js';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [PlayersModule, TypeOrmModule.forFeature([Player])],
  controllers: [AuthController],
  providers: [SessionAuth, CredentialsService],
})
export class AuthModule {}
