import { Injectable } from '@nestjs/common';

@Injectable()
export class PlayersService {
    players: string[];
    constructor() {
        this.players = ['Player1', 'Player2',  'Player3'];
    }
    getOne(position: number)  {
        if (position < this.players.length) {
            return this.players[position];
        }
    }
    getAll() {
        return this.players;
    }
    create(name: string) {
        this.players.push(name);
    }
}
