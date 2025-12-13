import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { DeviceStatus, DeviceStatusDocument } from 'src/database/device-status.schema';
import { UpdateStatusDto } from './dto/update-status.dto';

@Injectable()
export class DeviceService {
    constructor(
        @InjectModel(DeviceStatus.name)
        private deviceStatusModel: Model<DeviceStatusDocument>,
    ) { }

    async updateDeviceStatus(dto: UpdateStatusDto): Promise<DeviceStatusDocument> {
        const updatedStatus = await this.deviceStatusModel.findOneAndUpdate(
            { pk: dto.pk },
            { $set: dto },
            { upsert: true, new: true },
        ).exec();
        return updatedStatus;
    }

    async findAll(): Promise<DeviceStatusDocument[]> {
        return this.deviceStatusModel.find().exec();
    }
}