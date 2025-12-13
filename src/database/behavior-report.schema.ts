import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type BehaviorReportDocument = HydratedDocument<BehaviorReport>;

@Schema({ _id: false })
class InteractionDetails {
    @Prop({ type: Number })
    dinhCao: number;
    @Prop({ type: Number })
    xemXet: number;
    @Prop({ type: Number })
    tiepCan: number;
    @Prop({ type: Number })
    luotXem: number;
}

@Schema({ timestamps: true })
export class BehaviorReport {
    @Prop({ type: String, required: true })
    device_id: string;

    @Prop({ type: Date, required: true })
    start_time: Date;

    @Prop({ type: Number })
    total_duration: number;

    @Prop({ type: Number })
    interest_score: number;

    @Prop({ type: InteractionDetails })
    chiTiet: InteractionDetails;
}

export const BehaviorReportSchema = SchemaFactory.createForClass(BehaviorReport);