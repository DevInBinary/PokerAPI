import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import {TablesController} from "./tables/tables.controller";
import {ConfigModule} from '@nestjs/config';
import { TablesService } from './tables/tables.service';
import { PlayersService } from './players/players.service';
import { PlayersController } from './players/players.controller';
import { AuthenticationModule } from '@nestjs/authentication';
import { AuthModule } from './auth/auth.module.js';
import { PlayersModule } from './players/players.module';
import {TypeOrmModule} from '@nestjs/typeorm';

@Module({
  imports:  [TypeOrmModule.forRoot({
              type: "better-sqlite3",
              database: "db.sqlite",
              autoLoadEntities: true,
              synchronize: true
            }),
    
            ConfigModule.forRoot(), 
            AuthenticationModule.forRoot({
                session: {
                  absoluteTtl: '14d', // signed out after 14 days, however active
                  idleTtl: '3d', // or after 3 days without a request
                },
            }),
            PlayersModule,
            AuthModule,
            ],
  controllers: [AppController, TablesController, PlayersController],
  providers: [AppService, TablesService, PlayersService],
})
export class AppModule {}