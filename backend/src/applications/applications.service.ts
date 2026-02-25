import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Application, ApplicationDocument, ApplicationStage } from './application.schema';

@Injectable()
export class ApplicationsService {
    constructor(
        @InjectModel(Application.name) private applicationModel: Model<ApplicationDocument>,
    ) { }

    async findByUser(userId: string): Promise<ApplicationDocument[]> {
        return this.applicationModel
            .find({ userId })
            .populate('jobId')
            .sort({ updatedAt: -1 })
            .exec();
    }

    async findByStage(userId: string, stage: ApplicationStage): Promise<ApplicationDocument[]> {
        return this.applicationModel
            .find({ userId, stage })
            .populate('jobId')
            .sort({ updatedAt: -1 })
            .exec();
    }

    async findById(id: string): Promise<ApplicationDocument> {
        const app = await this.applicationModel.findById(id).populate('jobId').exec();
        if (!app) throw new NotFoundException('Application not found');
        return app;
    }

    async create(userId: string, jobId: string, fitScore?: number, fitExplanation?: string): Promise<ApplicationDocument> {
        return this.applicationModel.create({
            userId,
            jobId,
            stage: ApplicationStage.SCRAPED,
            fitScore,
            fitExplanation,
            history: [{ stage: ApplicationStage.SCRAPED, timestamp: new Date() }],
        });
    }

    async updateStage(id: string, stage: ApplicationStage, notes?: string): Promise<ApplicationDocument> {
        const app = await this.applicationModel.findById(id).exec();
        if (!app) throw new NotFoundException('Application not found');

        app.stage = stage;
        app.history.push({ stage, timestamp: new Date(), notes } as any);
        if (notes) app.notes = notes;

        return app.save();
    }

    async updateResume(id: string, tailoredResume: string): Promise<ApplicationDocument | null> {
        return this.applicationModel
            .findByIdAndUpdate(id, { tailoredResume }, { new: true })
            .exec();
    }

    async updateCoverLetter(id: string, coverLetter: string): Promise<ApplicationDocument | null> {
        return this.applicationModel
            .findByIdAndUpdate(id, { coverLetter }, { new: true })
            .exec();
    }

    async getStats(userId: string) {
        const pipeline = [
            { $match: { userId } },
            { $group: { _id: '$stage', count: { $sum: 1 } } },
        ];
        const results = await this.applicationModel.aggregate(pipeline).exec();
        const stats: Record<string, number> = {};
        for (const stage of Object.values(ApplicationStage)) {
            stats[stage] = 0;
        }
        for (const result of results) {
            stats[result._id] = result.count;
        }
        return stats;
    }
}
