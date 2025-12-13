import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type DeviceStatusDocument = HydratedDocument<DeviceStatus>;

@Schema({ timestamps: true })
export class DeviceStatus {
    @Prop({ required: true, unique: true, type: String })
    pk: string;

    @Prop({ type: Number })
    last_score: number;

    @Prop({ type: String })
    last_image: string;

    @Prop({ type: String, required: true })
    status: string;

    @Prop()
    createdAt: Date;

    @Prop()
    updatedAt: Date;
}

export const DeviceStatusSchema = SchemaFactory.createForClass(DeviceStatus);