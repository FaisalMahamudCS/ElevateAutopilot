import { Controller, Get, Put, Body, UseGuards, Request } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @Get('me')
    async getProfile(@Request() req) {
        return this.usersService.findById(req.user.userId);
    }

    @Put('me')
    async updateProfile(@Request() req, @Body() data: any) {
        return this.usersService.update(req.user.userId, data);
    }

    @Put('me/preferences')
    async updatePreferences(@Request() req, @Body() preferences: any) {
        return this.usersService.updatePreferences(req.user.userId, preferences);
    }
}
