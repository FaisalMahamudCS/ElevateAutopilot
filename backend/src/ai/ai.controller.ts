import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { AiService } from './ai.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('ai')
@UseGuards(JwtAuthGuard)
export class AiController {
    constructor(private readonly aiService: AiService) { }

    @Post('fit-score')
    scoreFit(@Body() body: { resumeText: string; jobDescription: string }) {
        return this.aiService.scoreFit(body.resumeText, body.jobDescription);
    }

    @Post('tailor-resume')
    tailorResume(@Body() body: { resumeText: string; jobDescription: string }) {
        return this.aiService.tailorResume(body.resumeText, body.jobDescription);
    }

    @Post('cover-letter')
    generateCoverLetter(
        @Body() body: { resumeText: string; jobTitle: string; company: string; jobDescription: string },
    ) {
        return this.aiService.generateCoverLetter(
            body.resumeText, body.jobTitle, body.company, body.jobDescription,
        );
    }

    @Post('interview-prep')
    generateInterviewPrep(
        @Body() body: { jobTitle: string; company: string; jobDescription: string },
    ) {
        return this.aiService.generateInterviewPrep(body.jobTitle, body.company, body.jobDescription);
    }
}
