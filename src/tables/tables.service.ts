import { Injectable } from '@nestjs/common';

@Injectable()
export class TablesService {
    tables: string[];
    constructor() {
        this.tables = ['Table1', 'Table2',  'Table3'];
    }
    getOne(position: number)  {
        if (position < this.tables.length) {
            return this.tables[position];
        }
    }
    getAll() {
        return this.tables;
    }
    create(name: string) {
        this.tables.push(name);
    }

}