import {Body, Controller, Get, HttpCode, HttpStatus, Param, Post, ParseIntPipe} from '@nestjs/common';
import {PlayersService} from "./players.service";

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
    getTable(@Param('id', ParseIntPipe) id: number) {
        // This action returns all details on the cat identified by name
        return "http://localhost:1234/players/" + id + " returns " + this.playersService.getOne(id)
    }

    @Post()
    createOne(@Body("name") name : string){
        return this.playersService.create(name)
    }
}
