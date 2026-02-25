import { Controller, Get, Post, Param, Query, UseGuards } from '@nestjs/common';
import { JobsService } from './jobs.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('jobs')
export class JobsController {
    constructor(private readonly jobsService: JobsService) { }

    @Get()
    findAll(
        @Query('search') search?: string,
        @Query('location') location?: string,
        @Query('remote') remote?: string,
        @Query('type') type?: string,
        @Query('page') page?: string,
        @Query('limit') limit?: string,
    ) {
        return this.jobsService.findAll({
            search,
            location,
            remote: remote === 'true' ? true : remote === 'false' ? false : undefined,
            type,
            page: page ? parseInt(page, 10) : 1,
            limit: limit ? parseInt(limit, 10) : 20,
        });
    }

    @Get(':id')
    findById(@Param('id') id: string) {
        return this.jobsService.findById(id);
    }

    @Post('seed')
    seed() {
        return this.jobsService.seed();
    }
}
