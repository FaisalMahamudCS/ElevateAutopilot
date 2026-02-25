import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type JobDocument = Job & Document;

@Schema({ timestamps: true })
export class Job {
    @Prop({ required: true })
    title: string;

    @Prop({ required: true })
    company: string;

    @Prop()
    location: string;

    @Prop()
    salary: string;

    @Prop({ required: true })
    description: string;

    @Prop({ type: [String], default: [] })
    skills: string[];

    @Prop()
    source: string;

    @Prop()
    sourceUrl: string;

    @Prop({ default: 'full-time' })
    type: string;

    @Prop({ default: false })
    remote: boolean;

    @Prop()
    experienceLevel: string;

    @Prop()
    postedAt: Date;

    @Prop({ type: Object })
    metadata: Record<string, any>;
}

export const JobSchema = SchemaFactory.createForClass(Job);
JobSchema.index({ title: 'text', company: 'text', description: 'text' });
