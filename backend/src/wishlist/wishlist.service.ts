import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { WishlistItem, WishlistDocument } from './wishlist.schema';

@Injectable()
export class WishlistService {
    constructor(
        @InjectModel(WishlistItem.name) private wishlistModel: Model<WishlistDocument>,
    ) { }

    async findByUser(userId: string): Promise<WishlistDocument[]> {
        return this.wishlistModel.find({ userId }).populate('jobId').sort({ createdAt: -1 }).exec();
    }

    async add(userId: string, jobId: string, notes?: string, priority?: string): Promise<WishlistDocument> {
        return this.wishlistModel.findOneAndUpdate(
            { userId, jobId },
            { userId, jobId, notes, priority },
            { upsert: true, new: true },
        ).exec();
    }

    async remove(userId: string, jobId: string): Promise<void> {
        await this.wishlistModel.deleteOne({ userId, jobId }).exec();
    }

    async isInWishlist(userId: string, jobId: string): Promise<boolean> {
        const item = await this.wishlistModel.findOne({ userId, jobId }).exec();
        return !!item;
    }

    async getWishlistJobIds(userId: string): Promise<string[]> {
        const items = await this.wishlistModel.find({ userId }).select('jobId').exec();
        return items.map((item) => item.jobId.toString());
    }
}
