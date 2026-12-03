import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AuthSession, AuthSessionDocument } from './schemas/auth-session.schema.js';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor(
        private configService: ConfigService,
        @InjectModel(AuthSession.name) private authSessionModel: Model<AuthSessionDocument>,
    ) {
        const secret = configService.get<string>('JWT_SECRET_KEY');
        if (!secret) {
            throw new Error('JWT_SECRET_KEY is not configured in environment variables');
        }
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: secret,
        });
    }

    async validate(payload: any) {
        if (!payload.sid || !payload.sub) throw new UnauthorizedException('Session is no longer active');
        const activeSession = await this.authSessionModel.exists({
            _id: String(payload.sub),
            sessionId: payload.sid,
            expiresAt: { $gt: new Date() },
        });
        if (!activeSession) throw new UnauthorizedException('Session is no longer active');
        return { userId: payload.sub, username: payload.username, role: payload.role };
    }
}
