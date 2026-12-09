//aiplayer.entity.ts

import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class AIPlayer {

    @PrimaryGeneratedColumn()
    id: number

    @Column()
    name: string

    @Column()
    bank: number = 1000;
}