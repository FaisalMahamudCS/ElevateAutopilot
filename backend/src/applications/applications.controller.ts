import { Controller, Get, Post, Put, Param, Body, Query, UseGuards, Request } from '@nestjs/common';
import { ApplicationsService } from './applications.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ApplicationStage } from './application.schema';

@Controller('applications')
@UseGuards(JwtAuthGuard)
export class ApplicationsController {
    constructor(private readonly applicationsService: ApplicationsService) { }

    @Get()
    findAll(@Request() req, @Query('stage') stage?: ApplicationStage) {
        if (stage) {
            return this.applicationsService.findByStage(req.user.userId, stage);
        }
        return this.applicationsService.findByUser(req.user.userId);
    }

    @Get('stats')
    getStats(@Request() req) {
        return this.applicationsService.getStats(req.user.userId);
    }

    @Get(':id')
    findById(@Param('id') id: string) {
        return this.applicationsService.findById(id);
    }

    @Post()
    create(
        @Request() req,
        @Body() body: { jobId: string; fitScore?: number; fitExplanation?: string },
    ) {
        return this.applicationsService.create(
            req.user.userId,
            body.jobId,
            body.fitScore,
            body.fitExplanation,
        );
    }

    @Put(':id/stage')
    updateStage(
        @Param('id') id: string,
        @Body() body: { stage: ApplicationStage; notes?: string },
    ) {
        return this.applicationsService.updateStage(id, body.stage, body.notes);
    }
}
