import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AdminUser, AdminUserSchema } from './admin-user.schema';
import { BehaviorReport, BehaviorReportSchema } from './behavior-report.schema';
import { DeviceStatus, DeviceStatusSchema } from './device-status.schema';

@Module({
    imports: [
        MongooseModule.forFeature([
            { name: AdminUser.name, schema: AdminUserSchema },
            { name: DeviceStatus.name, schema: DeviceStatusSchema },
            { name: BehaviorReport.name, schema: BehaviorReportSchema },
        ]),
    ],
    exports: [MongooseModule],
})
export class DatabaseModule { }