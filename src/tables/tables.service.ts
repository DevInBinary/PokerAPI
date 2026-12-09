//tables.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';
import type { AIPlayer } from '../players/aiplayer.js';

export interface Table {
    id: number;
    name: string;
    deck: string[];
    players: number[];
    aiPlayers: AIPlayer[];
    started: boolean; //partie commencé ? true > oui, false > non
    hands: Record<string, string[]>; //tableau associatif id joueur, les cartes de sa main
}

@Injectable()
export class TablesService {
    tables: Table[];
    private nextAiPlayerId = 1;
    private static readonly TABLE_SIZE = 3;

    /* Constructeur de TablesService */
    constructor() {
        this.tables = [1, 2, 3].map((id) => this.newTable(id, `Table${id}`));
    }

    private newTable(id: number, name: string): Table {
        return {
            id,
            name,
            deck: this.createDeck(),
            players: [],
            aiPlayers: [],
            started: false,
            hands: {},
        };
    }

    /* méthodes privées */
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
        const cards = [...deck];
        for (let i = cards.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [cards[i], cards[j]] = [cards[j], cards[i]];
        }
        return cards;
    }
    /* méthodes publiques */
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

    shuffle(tableId: number): Table {
        const table = this.getOne(tableId);
        table.deck = this.shuffleDeck(table.deck);
        return table;
    }

    private addAiPlayer(table: Table): AIPlayer {
        const id = this.nextAiPlayerId++;
        const ai: AIPlayer = { id: `ai-${id}`, name: `Bot ${id}` };
        table.aiPlayers.push(ai);
        return ai;
    }

    private syncAiPlayers(table: Table): void {
        if (table.players.length === 0) {
            table.aiPlayers = [];
            return;
        }
        const missing = Math.max(0, TablesService.TABLE_SIZE - table.players.length);
        while (table.aiPlayers.length < missing) {
            this.addAiPlayer(table);
        }
        table.aiPlayers = table.aiPlayers.slice(0, missing);
    }

    create(name: string) {
        // Attention : length + 1 réutilise un id si tu supprimes un jour une table.
        const table = this.newTable(this.tables.length + 1, name);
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

    start(tableId: number): Table {
        const table = this.getOne(tableId);

        // Paquet neuf à chaque partie : les pop() d'une partie précédente l'ont entamé.
        table.deck = this.createDeck();
        table.started = true;
        table.hands = {};

        const everyone = [...table.players.map(String), ...table.aiPlayers.map((ai) => ai.id)];
        for (const id of everyone) {
            table.hands[id] = [table.deck.pop()!, table.deck.pop()!];
        }
        return table;
    }

}


