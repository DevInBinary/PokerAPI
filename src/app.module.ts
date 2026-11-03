import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import {TablesController} from "./tables/tables.controller";
import {ConfigModule} from '@nestjs/config';
import { TablesService } from './tables/tables.service';

@Module({
  imports: [ConfigModule.forRoot()],
  controllers: [AppController, TablesController],
  providers: [AppService, TablesService],
})
export class AppModule {}
