//players.service.ts

import { Injectable } from '@nestjs/common';
import { Player } from '../players/player';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Player as PlayerEntity} from '../entities/player.entity';

@Injectable()
export class PlayersService {
    constructor(@InjectRepository(PlayerEntity) private repo : Repository<PlayerEntity>) {
        
    }

    getOne(id: number)  {
        return this.repo.findOneBy({ id });
    }

    getAll() {
        return this.repo.find()
    }

    async create(email: string, password: string) {
        const player = this.repo.create({email: email, password: password})
        return this.repo.save(player)
    }

    async updatePasswordHash(user_id: number, hashed_password:string) : Promise<PlayerEntity|null>{
        await this.repo.update(user_id, { password: hashed_password });
        return this.repo.findOneBy({ id: user_id });
    }

    async findCredentials(email:string) : Promise<PlayerEntity|null>{
        return this.repo.findOneBy({ email });
    }

    async findByEmail(email: string) : Promise<PlayerEntity|null>{
        return this.repo.findOneBy({ email });
    }
}
