import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from './config/config.module';
import { ConfigService } from './config/config.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { JobsModule } from './jobs/jobs.module';
import { WishlistModule } from './wishlist/wishlist.module';
import { ApplicationsModule } from './applications/applications.module';
import { AiModule } from './ai/ai.module';

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forRootAsync({
            imports: [ConfigModule],
            useFactory: (configService: ConfigService) => ({
                uri: configService.mongoUri,
            }),
            inject: [ConfigService],
        }),
        AuthModule,
        UsersModule,
        JobsModule,
        WishlistModule,
        ApplicationsModule,
        AiModule,
    ],
})
export class AppModule { }
