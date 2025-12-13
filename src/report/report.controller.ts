import { Controller, Post, Body, UsePipes, ValidationPipe, Get, Param } from '@nestjs/common';
import { ReportService } from './report.service';
import { CreateReportDto } from './dto/create-report.dto';

@Controller('api/reports')
export class ReportController {
    constructor(private readonly reportService: ReportService) { }

    @Post()
    @UsePipes(new ValidationPipe({ transform: true }))
    async createReport(@Body() createReportDto: CreateReportDto) {
        return this.reportService.createReport(createReportDto);
    }

    @Get(':id')
    async findOne(@Param('id') id: string) {
        return this.reportService.findOneById(id);
    }
}