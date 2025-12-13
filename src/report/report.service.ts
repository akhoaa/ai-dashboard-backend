import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BehaviorReport, BehaviorReportDocument } from 'src/database/behavior-report.schema';
import { CreateReportDto } from './dto/create-report.dto';
import * as mongoose from 'mongoose';

@Injectable()
export class ReportService {
    constructor(
        @InjectModel(BehaviorReport.name)
        private behaviorReportModel: Model<BehaviorReportDocument>,
    ) { }

    async createReport(dto: CreateReportDto): Promise<BehaviorReportDocument> {
        const newReport = new this.behaviorReportModel({
            device_id: dto.device_id,
            start_time: new Date(dto.start_time),
            total_duration: dto.total_duration,
            interest_score: dto.interest_score,
            chiTiet: dto.chiTiet,
        });
        return newReport.save();
    }

    async findOneById(id: string): Promise<BehaviorReportDocument> {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            throw new BadRequestException('Invalid report ID format');
        }
        const report = await this.behaviorReportModel.findById(id).exec();
        if (!report) {
            throw new BadRequestException(`Report with ID ${id} not found`);
        }
        return report;
    }
}