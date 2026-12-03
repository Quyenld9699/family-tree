import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { AuthController } from './auth.controller.js';
import { UserModule } from '../user/user.module.js';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtStrategy } from './jwt.strategy.js';
import { MongooseModule } from '@nestjs/mongoose';
import { GuestCode, GuestCodeSchema } from './schemas/guest-code.schema.js';
import { GuestLoginAttempt, GuestLoginAttemptSchema } from './schemas/guest-login-attempt.schema.js';
import { AuthSession, AuthSessionSchema } from './schemas/auth-session.schema.js';

@Module({
    imports: [
        UserModule,
        PassportModule,
        ConfigModule,
        MongooseModule.forFeature([
            { name: GuestCode.name, schema: GuestCodeSchema },
            { name: GuestLoginAttempt.name, schema: GuestLoginAttemptSchema },
            { name: AuthSession.name, schema: AuthSessionSchema },
        ]),
        JwtModule.registerAsync({
            imports: [ConfigModule],
            useFactory: async (configService: ConfigService) => {
                const secret = configService.get<string>('JWT_SECRET_KEY');
                if (!secret) {
                    throw new Error('JWT_SECRET_KEY is not configured in environment variables');
                }
                return {
                    secret,
                    signOptions: { expiresIn: '15m' },
                };
            },
            inject: [ConfigService],
        }),
    ],
    controllers: [AuthController],
    providers: [AuthService, JwtStrategy],
    exports: [AuthService],
})
export class AuthModule {}
