//auth.controller.ts

import { Body, Controller, Get, HttpCode, NotFoundException, Param, ParseIntPipe, Patch, Post, Query, UnauthorizedException } from '@nestjs/common';
import { Public, SignInService } from '@nestjs/authentication';
import { SignInDto, SignUpDto } from './auth.dto.js';
import { CredentialsService } from './credentials.service.js';
import { PlayersService } from '../players/players.service.js';

@Public()
@Controller('auth')
export class AuthController {
  constructor(
    private readonly credentialsService: CredentialsService,
    private readonly signInService: SignInService,
    private readonly playerService: PlayersService,
  ) {}

  @Post('sign-up')
  async signUp(@Body() body: SignUpDto) {
    const player = await this.credentialsService.register(body.email, body.password);
    await this.signInService.signIn(String(player.id), { method: 'password' });
    //await this.playerService.create(body.email, body.password);
    return player;
  }

  @Post('sign-in')
  @HttpCode(200)
  async signIn(@Body() body: SignInDto) {
    const player = await this.credentialsService.verify(body.email, body.password);
    if (!player) {
      throw new UnauthorizedException('Invalid email or password');
    }
    const { session } = await this.signInService.signIn(String(player.id), { method: 'password' });
    return { mfaRequired: session.mfa === 'pending' };
  }

  @Get('by-email')
  async findByEmail(@Query('email') email: string) {
    const player = await this.playerService.findByEmail(email);
    if (!player) {
      throw new NotFoundException('Player not found');
    }
    return player;
  }
}
