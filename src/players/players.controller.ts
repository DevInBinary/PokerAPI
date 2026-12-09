//players.controller.ts

import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  ParseIntPipe,
} from '@nestjs/common';
import { PlayersService } from './players.service';
import { CurrentUser, Public } from '@nestjs/authentication';
import { Player } from '../entities/player.entity';

@Controller('players')
export class PlayersController {
  constructor(private readonly playersService: PlayersService) {}
  @Get('me')
  me(@CurrentUser('id') user: Player) {
    return this.playersService.getAll();
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @Public()
  getOne(@Param('id', ParseIntPipe) id: number) {
    // This action returns all details on the cat identified by name
    return this.playersService.getOne(id);
  }
}
