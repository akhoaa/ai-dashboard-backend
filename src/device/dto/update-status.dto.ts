import { IsNotEmpty, IsString, IsNumber, IsOptional } from 'class-validator';

export class UpdateStatusDto {
    @IsString()
    @IsNotEmpty()
    pk: string;

    @IsNumber()
    @IsOptional()
    last_score: number;

    @IsString()
    @IsOptional()
    last_image: string;

    @IsString()
    @IsNotEmpty()
    status: string;
}