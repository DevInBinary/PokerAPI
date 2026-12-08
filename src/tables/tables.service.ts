//tables.service.ts

import { Injectable } from '@nestjs/common';

export interface Table {
  id: number;
  name: string;
  deck: string[];
}

@Injectable()
export class TablesService {
    tables: Table[];

    constructor() {
    this.tables = [
        {
            id: 1,
            name: 'Table1',
            deck: this.createDeck(),
        },
        {
            id: 2,
            name: 'Table2',
            deck: this.createDeck(),
        },
        {
            id: 3,
            name: 'Table3',
            deck: this.createDeck(),
        },
    ];
  }

    private createDeck(): string[] {
        return [
        'A♠', 'K♠', 'Q♠', 'J♠', '10♠', '9♠', '8♠', '7♠', '6♠', '5♠', '4♠', '3♠', '2♠',
        'A♥', 'K♥', 'Q♥', 'J♥', '10♥', '9♥', '8♥', '7♥', '6♥', '5♥', '4♥', '3♥', '2♥',
        'A♦', 'K♦', 'Q♦', 'J♦', '10♦', '9♦', '8♦', '7♦', '6♦', '5♦', '4♦', '3♦', '2♦',
        'A♣', 'K♣', 'Q♣', 'J♣', '10♣', '9♣', '8♣', '7♣', '6♣', '5♣', '4♣', '3♣', '2♣',
        ];
    }

    getOne(id: number)  {
        /*if (position < this.tables.length) {
            return this.tables[position];
        */   
        return this.tables.find(table => table.id === id);     
    }
    getAll() {
        return this.tables;
    }
    create(name: string) {
        const table: Table = {
            id: this.tables.length + 1,
            name,
            deck: this.createDeck(),
        };
        
        this.tables.push(table);

        return table;
    }

}