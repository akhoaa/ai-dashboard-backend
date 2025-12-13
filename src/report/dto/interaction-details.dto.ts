// src/report/dto/interaction-details.dto.ts
import { IsNumber, IsOptional } from 'class-validator';

export class InteractionDetailsDto {
    @IsNumber()
    @IsOptional()
    dinhCao: number;

    @IsNumber()
    @IsOptional()
    xemXet: number;

    @IsNumber()
    @IsOptional()
    tiepCan: number;

    @IsNumber()
    @IsOptional()
    luotXem: number;
}