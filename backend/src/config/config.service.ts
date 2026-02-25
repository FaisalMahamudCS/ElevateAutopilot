import { Injectable } from '@nestjs/common';

@Injectable()
export class ConfigService {
    get mongoUri(): string {
        return process.env.MONGODB_URI || 'mongodb://localhost:27017/careerpilot';
    }

    get jwtSecret(): string {
        return process.env.JWT_SECRET || 'careerpilot-dev-secret';
    }

    get jwtExpiresIn(): string {
        return process.env.JWT_EXPIRES_IN || '7d';
    }

    get port(): number {
        return parseInt(process.env.PORT || '3000', 10);
    }

    get redisHost(): string {
        return process.env.REDIS_HOST || 'localhost';
    }

    get redisPort(): number {
        return parseInt(process.env.REDIS_PORT || '6379', 10);
    }

    get groqApiKey(): string {
        return process.env.GROQ_API_KEY || '';
    }

    get openRouterApiKey(): string {
        return process.env.OPENROUTER_API_KEY || '';
    }
}
