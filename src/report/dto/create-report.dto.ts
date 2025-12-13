import { IsNotEmpty, IsString, IsNumber, IsDateString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { InteractionDetailsDto } from './interaction-details.dto';

export class CreateReportDto {
    @IsString()
    @IsNotEmpty()
    device_id: string;

    @IsDateString()
    @IsNotEmpty()
    start_time: string;

    @IsNumber()
    @IsNotEmpty()
    total_duration: number;

    @IsNumber()
    @IsNotEmpty()
    interest_score: number;

    @ValidateNested()
    @Type(() => InteractionDetailsDto)
    @IsNotEmpty()
    chiTiet: InteractionDetailsDto;
}