import {Controller, Get, Param, HttpStatus, HttpCode} from '@nestjs/common';

@Controller('cats')
export class CatsController {
    @Get()
    findAll() {
        return 'This action returns all cats';
    }
    @Get(':name')
    @HttpCode(HttpStatus.OK)
    findOne(@Param('name') name: string) {
        return 'This action returns the cat named ' + name;
    }
}