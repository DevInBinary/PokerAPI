import {Body, Controller, Get, HttpCode, HttpStatus, Param, Post, ParseIntPipe} from '@nestjs/common';
import {UsersService} from "./user.service";

@Controller('users')
export class UsersController {
    constructor(
        private readonly usersService: UsersService
    ) {}
    @Get()
    tables() {
        return this.usersService.getAll()
    }

    @Get(':id')
    @HttpCode(HttpStatus.OK)
    getTable(@Param('id', ParseIntPipe) id: number) {
        // This action returns all details on the cat identified by name
        return "http://localhost:8080/players/" + id + " returns " + this.usersService.getOne(id)
    }

    @Post()
    createOne(@Body("name") name : string){
        return this.usersService.create(name)
    }
}
