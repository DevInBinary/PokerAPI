//players.controller.ts

import {Body, Controller, Get, HttpCode, HttpStatus, Param, Post, ParseIntPipe} from '@nestjs/common';
import {PlayersService} from "./players.service";
import { Public } from '@nestjs/authentication';

@Controller('players')
export class PlayersController {
    constructor(
        private readonly playersService: PlayersService
    ) {}
    @Get()
    tables() {
        return this.playersService.getAll()
    }

    @Get(':id')
    @HttpCode(HttpStatus.OK)
    @Public()
    getTable(@Param('id', ParseIntPipe) id: number) {
        // This action returns all details on the cat identified by name
        return this.playersService.getOne(id)
    }

}
