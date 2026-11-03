import {Body, Get, Controller, HttpCode, HttpStatus, Param, Post} from '@nestjs/common';
import { TablesService } from './tables.service';

@Controller('tables')
export class TablesController {

    constructor(private readonly tablesService: TablesService) {}

    @Get()
    tables() {
        return this.tablesService.getAll()
    }

    @Get(':id')
    @HttpCode(HttpStatus.OK)
    getTable(@Param('id') id: string) {
        // This action returns all details on the cat identified by name
        return this.tablesService.getOne(Number(id));
    }

    @Post()
    createOne(@Body("name") name : string){
        return this.tablesService.create(name)
    }
}