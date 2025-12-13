import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BehaviorReport, BehaviorReportDocument } from 'src/database/behavior-report.schema';
import { DeviceStatus, DeviceStatusDocument } from 'src/database/device-status.schema';

@Injectable()
export class DashboardService {
    constructor(
        @InjectModel(DeviceStatus.name)
        private deviceStatusModel: Model<DeviceStatusDocument>,
        @InjectModel(BehaviorReport.name)
        private behaviorReportModel: Model<BehaviorReportDocument>,
    ) { }

    async getLiveFeed() {
        const statusEvents = await this.deviceStatusModel
            .find()
            .sort({ updatedAt: -1 })
            .limit(10)
            .exec();

        const reportEvents = await this.behaviorReportModel
            .find()
            .sort({ start_time: -1 })
            .limit(10)
            .exec();

        const formattedStatus = statusEvents.map(event => ({
            type: 'status',
            time: event.updatedAt,
            deviceId: event.pk.split('#')[3],
            data: {
                status: event.status,
                last_score: event.last_score,
            },
        }));

        const formattedReports = reportEvents.map(event => ({
            type: 'report',
            time: event.start_time,
            deviceId: event.device_id,
            data: {
                id: event._id,
                interest_score: event.interest_score,
            },
        }));

        const allEvents = [...formattedStatus, ...formattedReports];
        allEvents.sort((a, b) => b.time.getTime() - a.time.getTime());
        return allEvents.slice(0, 15);
    }
}