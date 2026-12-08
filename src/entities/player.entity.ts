import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Player {

    @PrimaryGeneratedColumn()
    id: number

    @Column()
    email: string

    @Column()
    password: string;
}