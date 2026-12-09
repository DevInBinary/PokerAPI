//aiplayers.service.ts

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AIPlayer as AIPlayerEntity} from '../entities/aiplayer.entity';

@Injectable()
export class AIPlayersService {
    constructor(@InjectRepository(AIPlayerEntity) private repo : Repository<AIPlayerEntity>) {
        
    }

    getOne(id: number)  {
        return this.repo.findOneBy({ id });
    }

    getAll() {
        return this.repo.find()
    }
}
