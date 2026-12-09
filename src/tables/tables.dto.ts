//tables.dto.ts

import { IsInt, IsString } from "class-validator";

export class CreateTableDto{
    @IsString()
    name: string;
}

export class PlayerTableDto {
  @IsInt()
  playerId: number;
}

export class AIPlayerTableDto {
  @IsInt()
  aiPlayerId: number;
}