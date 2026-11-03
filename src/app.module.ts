import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import {TablesController} from "./tables/tables.controller";
import {ConfigModule} from '@nestjs/config';
import { TablesService } from './tables/tables.service';
import { PlayersService } from './players/players.service';
import { PlayersController } from './players/players.controller';

@Module({
  imports: [ConfigModule.forRoot()],
  controllers: [AppController, TablesController, PlayersController],
  providers: [AppService, TablesService, PlayersService],
})
export class AppModule {}
