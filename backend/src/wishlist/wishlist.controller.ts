import { Controller, Get, Post, Delete, Param, Body, UseGuards, Request } from '@nestjs/common';
import { WishlistService } from './wishlist.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('wishlist')
@UseGuards(JwtAuthGuard)
export class WishlistController {
    constructor(private readonly wishlistService: WishlistService) { }

    @Get()
    findAll(@Request() req) {
        return this.wishlistService.findByUser(req.user.userId);
    }

    @Post(':jobId')
    add(
        @Request() req,
        @Param('jobId') jobId: string,
        @Body() body: { notes?: string; priority?: string },
    ) {
        return this.wishlistService.add(req.user.userId, jobId, body.notes, body.priority);
    }

    @Delete(':jobId')
    remove(@Request() req, @Param('jobId') jobId: string) {
        return this.wishlistService.remove(req.user.userId, jobId);
    }

    @Get('check/:jobId')
    check(@Request() req, @Param('jobId') jobId: string) {
        return this.wishlistService.isInWishlist(req.user.userId, jobId);
    }
}
