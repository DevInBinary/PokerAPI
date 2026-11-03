import {Body, Get, Controller, Dependencies, HttpCode, HttpStatus, Param, Post} from '@nestjs/common';
import { TablesService } from './tables.service';

@Controller('tables')
export class TablesController {

    constructor(
        private readonly tablesService: TablesService
    ) {}
    @Get()
    tables() {
        return this.tablesService.getAll()
    }

    @Get(':id')
    @HttpCode(HttpStatus.OK)
    getTable(@Param('id') id: number) {
        // This action returns all details on the cat identified by name
        return "http://localhost:1234/tables/" + id + " returns " + this.tablesService.getOne(id)
    }

    @Post()
    createOne(@Body("name") name : string){
        return this.tablesService.create(name)
    }
}