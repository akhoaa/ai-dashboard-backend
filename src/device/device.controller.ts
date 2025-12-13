import { Controller, Post, Body, UsePipes, ValidationPipe, Get } from '@nestjs/common';
import { DeviceService } from './device.service';
import { UpdateStatusDto } from './dto/update-status.dto';

@Controller('api/device')
export class DeviceController {
    constructor(private readonly deviceService: DeviceService) { }

    @Get()
    async findAll() {
        return this.deviceService.findAll();
    }

    @Post('status')
    @UsePipes(new ValidationPipe())
    async updateStatus(@Body() updateStatusDto: UpdateStatusDto) {
        return this.deviceService.updateDeviceStatus(updateStatusDto);
    }
}