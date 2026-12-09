//tables.controller.ts

import {Body, Get, Controller, HttpCode, HttpStatus, Param, Post, ParseIntPipe} from '@nestjs/common';
import { TablesService } from './tables.service';
import { CreateTableDto, PlayerTableDto } from './tables.dto';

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

    @Post(':id/join')
    @HttpCode(HttpStatus.OK)
    joinTable(@Param('id', ParseIntPipe) id: number, @Body() body: PlayerTableDto) {
    return this.tablesService.join(id, body.playerId);
  }

}