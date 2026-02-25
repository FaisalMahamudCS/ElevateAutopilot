import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

export type WishlistDocument = WishlistItem & Document;

@Schema({ timestamps: true })
export class WishlistItem {
    @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true })
    userId: string;

    @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Job', required: true })
    jobId: string;

    @Prop()
    notes: string;

    @Prop({ default: 'medium' })
    priority: string;
}

export const WishlistSchema = SchemaFactory.createForClass(WishlistItem);
WishlistSchema.index({ userId: 1, jobId: 1 }, { unique: true });
