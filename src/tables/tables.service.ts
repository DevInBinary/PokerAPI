//tables.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';
import { AIPlayer  } from '../players/aiplayer';

export interface Table {
    id: number;
    name: string;
    deck: string[];
    players: number[];
    aiPlayers: AIPlayer;
}

@Injectable()
export class TablesService {
    tables: Table[];
    private nextAiPlayerId = 1;

    /* Constructeur de TablesService */
    constructor() {
        this.tables = [
            {
                id: 1,
                name: 'Table1',
                deck: this.createDeck(),
                players: [],
                aiPlayers: []
            },
            {
                id: 2,
                name: 'Table2',
                deck: this.createDeck(),
                players: [],
                aiPlayers: []
            },
            {
                id: 3,
                name: 'Table3',
                deck: this.createDeck(),
                players: [],
                aiPlayers: []
            },
        ];
    }

    /* méthodes privées */
    private createDeck(): string[] {
        return [
            'A♠', 'K♠', 'Q♠', 'J♠', '10♠', '9♠', '8♠', '7♠', '6♠', '5♠', '4♠', '3♠', '2♠',
            'A♥', 'K♥', 'Q♥', 'J♥', '10♥', '9♥', '8♥', '7♥', '6♥', '5♥', '4♥', '3♥', '2♥',
            'A♦', 'K♦', 'Q♦', 'J♦', '10♦', '9♦', '8♦', '7♦', '6♦', '5♦', '4♦', '3♦', '2♦',
            'A♣', 'K♣', 'Q♣', 'J♣', '10♣', '9♣', '8♣', '7♣', '6♣', '5♣', '4♣', '3♣', '2♣',
        ];
    }

    private addAiPlayer(table: Table): AIPlayer {
        const id = this.nextAiPlayerId++;
        const ai: AIPlayer = { id: `ai-${id}`, name: `Bot ${id}`};
        table.aiPlayers.push(ai);
        return ai;
    }

    private syncAiPlayers(table: Table): void {
        if (table.players.length === 1) {
            if (table.aiPlayers.length === 0) {
                this.addAiPlayer(table);
            }
        } else {
            table.aiPlayers = [];
        }
    }

    getOne(id: number): Table {
        const table = this.tables.find((t) => t.id === id);
        if (!table) {
            throw new NotFoundException('Table not found');
        }
        return table;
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
            aiPlayers: []
        };

        this.tables.push(table);

        return table;
    }

    join(tableId: number, playerId: number): Table {
        const table = this.getOne(tableId);
        if (!table.players.includes(playerId)) {
            table.players.push(playerId);
        }
        this.syncAiPlayers(table);
        return table;
    }

    leave(tableId: number, playerId: number): Table {
        const table = this.getOne(tableId);
        table.players = table.players.filter((id) => id !== playerId);
        this.syncAiPlayers(table);
        return table;
    }

}