import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

export type ApplicationDocument = Application & Document;

export enum ApplicationStage {
    SCRAPED = 'scraped',
    REVIEWED = 'reviewed',
    APPLIED = 'applied',
    INTERVIEW = 'interview',
    OFFER = 'offer',
    REJECTED = 'rejected',
}

@Schema({ timestamps: true })
export class StageHistory {
    @Prop({ required: true, enum: ApplicationStage })
    stage: ApplicationStage;

    @Prop({ required: true, default: () => new Date() })
    timestamp: Date;

    @Prop()
    notes: string;
}

export const StageHistorySchema = SchemaFactory.createForClass(StageHistory);

@Schema({ timestamps: true })
export class Application {
    @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true })
    userId: string;

    @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Job', required: true })
    jobId: string;

    @Prop({ required: true, enum: ApplicationStage, default: ApplicationStage.SCRAPED })
    stage: ApplicationStage;

    @Prop()
    fitScore: number;

    @Prop()
    fitExplanation: string;

    @Prop()
    tailoredResume: string;

    @Prop()
    coverLetter: string;

    @Prop()
    notes: string;

    @Prop({ type: [StageHistorySchema], default: [] })
    history: StageHistory[];
}

export const ApplicationSchema = SchemaFactory.createForClass(Application);
ApplicationSchema.index({ userId: 1, jobId: 1 }, { unique: true });
