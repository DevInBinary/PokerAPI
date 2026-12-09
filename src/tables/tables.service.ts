//tables.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';

export interface Table {
    id: number;
    name: string;
    deck: string[];
    players: number[];
    started: boolean; //partie commencé ? true > oui, false > non
    hands: Record<number, string[]>; //tableau associatif id joueur, les cartes de sa main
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
            players: [],
            started: false,
            hands: {}
        },
        {
            id: 2,
            name: 'Table2',
            deck: this.createDeck(),
            players: [],
            started: false,
            hands: {}
        },
        {
            id: 3,
            name: 'Table3',
            deck: this.createDeck(),
            players: [],
            started: false,
            hands: {}
        },
    ];
  }

    private createDeck(): string[] {
        const deck = [
        'A♠', 'K♠', 'Q♠', 'J♠', '10♠', '9♠', '8♠', '7♠', '6♠', '5♠', '4♠', '3♠', '2♠',
        'A♥', 'K♥', 'Q♥', 'J♥', '10♥', '9♥', '8♥', '7♥', '6♥', '5♥', '4♥', '3♥', '2♥',
        'A♦', 'K♦', 'Q♦', 'J♦', '10♦', '9♦', '8♦', '7♦', '6♦', '5♦', '4♦', '3♦', '2♦',
        'A♣', 'K♣', 'Q♣', 'J♣', '10♣', '9♣', '8♣', '7♣', '6♣', '5♣', '4♣', '3♣', '2♣',
        ]
        return this.shuffleDeck(deck);;
    }

    private shuffleDeck(deck: string[]): string[] {
        return [...deck].sort(() => Math.random() - 0.5);
    }

    shuffle(tableId: number): Table {
        const table = this.tables.find((t) => t.id === tableId);
        if (!table) {
        throw new NotFoundException('Table not found');
        }
        table.deck = this.shuffleDeck(table.deck);
        return table;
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
            players: [],
            started: false,
            hands: {}
        };
        
        this.tables.push(table);

        return table;
    }

    join(tableId: number, playerId: number): Table {
        const table = this.tables.find((t) => t.id === tableId);
        if (!table) {
            throw new NotFoundException('Table not found');
        }
        if (!table.players.includes(playerId)) {
            table.players.push(playerId);
        }
        return table;
    }

    leave(tableId: number, playerId: number): Table {
        const table = this.tables.find((t) => t.id === tableId);
        if (!table) {
            throw new NotFoundException('Table not found');
        }
        table.players = table.players.filter((id) => id !== playerId);
        return table;
    }

    start(tableId: number): Table {
        const table = this.tables.find((t) => t.id === tableId);
        if (!table) {
            throw new NotFoundException('Table not found');
        }

        table.deck = this.shuffleDeck(table.deck);
        table.started = true;
        table.hands = {};

        for (const playerId of table.players) {
            table.hands[playerId] = [table.deck.pop()!, table.deck.pop()!]; //.pop() -> supprime et renvoie le dernier élément du tableau
        }

        return table;
    }

}