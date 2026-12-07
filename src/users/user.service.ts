import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
    users: string[];
    constructor() {
        this.users = ['Player1', 'Player2',  'Player3'];
    }
    getOne(position: number)  {
        if (position < this.users.length) {
            return this.users[position];
        }
    }
    getAll() {
        return this.users;
    }
    create(name: string) {
        this.users.push(name);
    }
}
