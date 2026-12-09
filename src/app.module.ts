//app.module.ts

import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TablesController } from './tables/tables.controller';
import { ConfigModule } from '@nestjs/config';
import { TablesService } from './tables/tables.service';
import './auth/auth-types';
import { AuthenticationModule } from '@nestjs/authentication';
import { AuthModule } from './auth/auth.module.js';
import { PlayersModule } from './players/players.module';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: 'db.sqlite',
      autoLoadEntities: true,
      synchronize: true,
    }),

    ConfigModule.forRoot(),
    AuthenticationModule.forRootAsync({
      useFactory: () => ({
        session: {
          absoluteTtl: '14d', // signed out after 14 days, however active
          idleTtl: '3d', // or after 3 days without a request
        },
        accessToken: {
          key: '76FY6z9Q1ajk3r3Cedbs/5E2EMa7nTH4wIfUojuIvJw=', // FIXME : This should be in a .env file
          issuer: 'https://api.example.com',
          audience: 'mobile-app',
          ttl: '15m',
        },
      }),
    }),
    PlayersModule,
    AuthModule,
  ],
  controllers: [AppController, TablesController],
  providers: [AppService, TablesService],
})
export class AppModule {}
