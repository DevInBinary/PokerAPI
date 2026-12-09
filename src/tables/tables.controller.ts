//tables.controller.ts

import {Body, Get, Controller, HttpCode, HttpStatus, Param, Post, ParseIntPipe} from '@nestjs/common';
import { TablesService } from './tables.service';
import { CreateTableDto, PlayerTableDto } from './tables.dto';
import { Player } from '../entities/player.entity';
import { CurrentUser } from '@nestjs/authentication';

@Controller('tables')
export class TablesController {

    constructor(private readonly tablesService: TablesService) {}

    @Get()
    tables() {
        return this.tablesService.getAll()
    }

    @Get(':id')
    @HttpCode(HttpStatus.OK)
    getTable(@Param('id', ParseIntPipe) id: number) {
        // This action returns all details on the cat identified by name
        return this.tablesService.getOne(Number(id));
    }

    @Post()
    createOne(@Body() body : CreateTableDto){
        return this.tablesService.create(body.name)
    }

    @Post(':id/shuffle')
    @HttpCode(HttpStatus.OK)
    shuffleTable(@Param('id', ParseIntPipe) id: number) {
        return this.tablesService.shuffle(id);
    }

    @Post(':id/join')
    @HttpCode(HttpStatus.OK)
    joinTable(@CurrentUser() user: Player, @Param('id', ParseIntPipe) id: number) {
        return this.tablesService.join(id, user.id);
    }

    @Post(':id/leave')
    @HttpCode(HttpStatus.OK)
    leaveTable(@CurrentUser() user: Player, @Param('id', ParseIntPipe) id: number) {
        return this.tablesService.leave(id, user.id);
    }

    @Post(':id/start')
    @HttpCode(HttpStatus.OK)
    startTable(@Param('id', ParseIntPipe) id: number) {
        return this.tablesService.start(id);
    }

}