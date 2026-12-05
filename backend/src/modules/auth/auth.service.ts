import {
    BadRequestException,
    ConflictException,
    HttpException,
    HttpStatus,
    Injectable,
    NotFoundException,
    UnauthorizedException,
} from '@nestjs/common';
import { UserService } from '../user/user.service.js';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import { Model, isValidObjectId } from 'mongoose';
import { GuestCode, GuestCodeDocument } from './schemas/guest-code.schema.js';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto.js';
import { UserRoles } from '../../constants/index.js';
import { ConfigService } from '@nestjs/config';
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { GuestLoginAttempt, GuestLoginAttemptDocument } from './schemas/guest-login-attempt.schema.js';
import { AuthSession, AuthSessionDocument } from './schemas/auth-session.schema.js';

const LOGIN_FAILURE_LIMIT = 5;
const LOGIN_FAILURE_WINDOW_MS = 5 * 60 * 1000;
const LOGIN_BLOCK_DURATION_MS = 5 * 60 * 1000;
const LOGIN_ATTEMPT_TTL_MS = 10 * 60 * 1000;

@Injectable()
export class AuthService {
    constructor(
        private userService: UserService,
        private jwtService: JwtService,
        private configService: ConfigService,
        @InjectModel(GuestCode.name) private guestCodeModel: Model<GuestCodeDocument>,
        @InjectModel(GuestLoginAttempt.name) private loginAttemptModel: Model<GuestLoginAttemptDocument>,
        @InjectModel(AuthSession.name) private authSessionModel: Model<AuthSessionDocument>,
    ) {}

    async validateUser(username: string, pass: string): Promise<any> {
        // Check for Admin via Environment Variable
        const adminPassword = this.configService.get<string>('ADMIN_PASSWORD');
        if (username === 'admin' && pass === adminPassword) {
            return {
                _id: 'admin_static_id',
                name: 'Admin',
                role: UserRoles.ADMIN,
                email: 'admin@local',
            };
        }

        const user = await this.userService.findByUsername(username);
        if (user && (await bcrypt.compare(pass, user.password))) {
            const { password, ...result } = user.toObject();
            return result;
        }
        return null;
    }

    async login(loginDto: LoginDto, ipAddress: string) {
        const ipHash = this.getIpHash(ipAddress, 'password-login');
        await this.assertLoginAllowed(ipHash);

        const user = await this.validateUser(loginDto.username, loginDto.password);
        if (!user) {
            await this.recordLoginFailure(ipHash);
            throw new UnauthorizedException('Invalid credentials');
        }
        await this.loginAttemptModel.deleteOne({ _id: ipHash }).exec();
        const tokens = await this.createSessionTokens(String(user._id), user.name, user.role);
        return { ...tokens, user };
    }

    async loginGuest(code: string, ipAddress: string) {
        const ipHash = this.getIpHash(ipAddress, 'guest-login');
        await this.assertLoginAllowed(ipHash);

        const guestCode = await this.guestCodeModel.findOne({ code, isActive: true });
        if (!guestCode) {
            await this.recordLoginFailure(ipHash);
            throw new UnauthorizedException('Invalid or expired code');
        }

        if (new Date() > guestCode.expiredAt) {
            await this.recordLoginFailure(ipHash);
            throw new UnauthorizedException('Invalid or expired code');
        }

        await this.loginAttemptModel.deleteOne({ _id: ipHash }).exec();

        // Determine role based on guest code configuration
        const role = guestCode.role === 'edit' ? UserRoles.EDITOR : UserRoles.GUEST;

        const tokens = await this.createSessionTokens(String(guestCode._id), 'Guest', role, guestCode.expiredAt);
        return { ...tokens, role };
    }

    async refreshSession(refreshToken: string) {
        const parsed = this.parseRefreshToken(refreshToken);
        if (!parsed) throw new UnauthorizedException('Invalid refresh token');

        const session = await this.authSessionModel.findOne({ sessionId: parsed.sessionId }).exec();
        if (!session || session.expiresAt.getTime() <= Date.now()) {
            if (session) await this.authSessionModel.deleteOne({ _id: session._id }).exec();
            throw new UnauthorizedException('Refresh session expired');
        }

        const submittedHash = this.hashRefreshSecret(parsed.secret);
        const candidateHash = Buffer.from(submittedHash, 'hex');
        const isCurrentToken = this.hashesMatch(session.refreshTokenHash, candidateHash);

        if (!isCurrentToken) {
            const isPreviousToken = session.previousRefreshTokenHash
                ? this.hashesMatch(session.previousRefreshTokenHash, candidateHash)
                : false;
            if (isPreviousToken) {
                // A recently rotated token was replayed: revoke the active session to contain it.
                await this.authSessionModel.deleteOne({ _id: session._id, sessionId: parsed.sessionId }).exec();
                throw new UnauthorizedException('Refresh token reuse detected');
            }
            throw new UnauthorizedException('Invalid refresh token');
        }

        const nextSecret = randomBytes(32).toString('base64url');
        const nextHash = this.hashRefreshSecret(nextSecret);
        const rotated = await this.authSessionModel.findOneAndUpdate(
            { _id: session._id, sessionId: parsed.sessionId, refreshTokenHash: submittedHash, expiresAt: { $gt: new Date() } },
            { $set: { previousRefreshTokenHash: submittedHash, refreshTokenHash: nextHash, lastUsedAt: new Date() } },
            { new: true },
        ).exec();

        if (!rotated) throw new UnauthorizedException('Refresh session is no longer active');

        const accessToken = this.signAccessToken(String(session._id), session.sessionId, session.role, session.username);
        return { access_token: accessToken, refresh_token: `${session.sessionId}.${nextSecret}` };
    }

    async logoutSession(refreshToken?: string) {
        const parsed = refreshToken ? this.parseRefreshToken(refreshToken) : null;
        if (parsed) {
            const session = await this.authSessionModel.findOne({ sessionId: parsed.sessionId })
                .select({ _id: 1, refreshTokenHash: 1, previousRefreshTokenHash: 1 })
                .lean()
                .exec();
            const candidateHash = Buffer.from(this.hashRefreshSecret(parsed.secret), 'hex');
            if (
                session &&
                (this.hashesMatch(session.refreshTokenHash, candidateHash) ||
                    (session.previousRefreshTokenHash && this.hashesMatch(session.previousRefreshTokenHash, candidateHash)))
            ) {
                await this.authSessionModel.deleteOne({ _id: session._id, sessionId: parsed.sessionId }).exec();
            }
        }
        return { success: true };
    }

    private async createSessionTokens(subject: string, username: string, role: string, validUntil?: Date) {
        const sessionId = randomBytes(18).toString('base64url');
        const refreshSecret = randomBytes(32).toString('base64url');
        const now = new Date();
        const maxSessionExpiry = now.getTime() + 30 * 24 * 60 * 60 * 1000;
        const expiresAt = new Date(Math.min(maxSessionExpiry, validUntil?.getTime() ?? maxSessionExpiry));

        await this.authSessionModel.findOneAndUpdate(
            { _id: subject },
            {
                $set: {
                    sessionId,
                    refreshTokenHash: this.hashRefreshSecret(refreshSecret),
                    previousRefreshTokenHash: null,
                    username,
                    role,
                    expiresAt,
                    lastUsedAt: now,
                },
            },
            { upsert: true, new: true, setDefaultsOnInsert: true },
        ).exec();

        return {
            access_token: this.signAccessToken(subject, sessionId, role, username),
            refresh_token: `${sessionId}.${refreshSecret}`,
        };
    }

    private signAccessToken(subject: string, sessionId: string, role: string, username: string): string {
        return this.jwtService.sign({ username, sub: subject, role, sid: sessionId });
    }

    private hashRefreshSecret(secret: string): string {
        return createHash('sha256').update(secret).digest('hex');
    }

    private hashesMatch(storedHash: string, candidateHash: Buffer): boolean {
        const stored = Buffer.from(storedHash, 'hex');
        return stored.length === candidateHash.length && timingSafeEqual(stored, candidateHash);
    }

    private parseRefreshToken(token: string): { sessionId: string; secret: string } | null {
        const separator = token.indexOf('.');
        if (separator <= 0 || separator === token.length - 1) return null;
        return { sessionId: token.slice(0, separator), secret: token.slice(separator + 1) };
    }

    async generateGuestCode(durationInDays: number, note: string, role: string = 'view') {
        // 32-character alphabet avoids visually ambiguous characters; 12 chars provide 60 bits.
        const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        const random = randomBytes(12);
        const code = Array.from(random, (byte) => alphabet[byte & 31]).join('');
        const expiredAt = new Date();
        expiredAt.setDate(expiredAt.getDate() + durationInDays);

        const newCode = new this.guestCodeModel({
            code,
            expiredAt,
            note,
            role,
        });
        return newCode.save();
    }

    private getIpHash(ipAddress: string, purpose: 'password-login' | 'guest-login'): string {
        const secret = this.configService.get<string>('JWT_SECRET_KEY');
        if (!secret) throw new Error('JWT_SECRET_KEY is not configured in environment variables');
        const key = purpose === 'guest-login' ? ipAddress : `${purpose}:${ipAddress}`;
        return createHmac('sha256', secret).update(key).digest('hex');
    }

    private async assertLoginAllowed(ipHash: string): Promise<void> {
        const attempt = await this.loginAttemptModel.findById(ipHash).select({ blockedUntil: 1 }).lean().exec();
        if (attempt?.blockedUntil && attempt.blockedUntil.getTime() > Date.now()) {
            throw new HttpException('Too many failed login attempts. Try again in 5 minutes.', HttpStatus.TOO_MANY_REQUESTS);
        }
    }

    private async recordLoginFailure(ipHash: string): Promise<void> {
        const now = new Date();
        const windowStartCutoff = new Date(now.getTime() - LOGIN_FAILURE_WINDOW_MS);
        const blockedUntil = new Date(now.getTime() + LOGIN_BLOCK_DURATION_MS);

        await this.loginAttemptModel.findOneAndUpdate(
            { _id: ipHash },
            [
                {
                    $set: {
                        windowStartedAt: {
                            $cond: [
                                {
                                    $or: [
                                        { $eq: [{ $ifNull: ['$windowStartedAt', null] }, null] },
                                        { $lte: ['$windowStartedAt', windowStartCutoff] },
                                    ],
                                },
                                now,
                                '$windowStartedAt',
                            ],
                        },
                        failedAttempts: {
                            $cond: [
                                {
                                    $or: [
                                        { $eq: [{ $ifNull: ['$windowStartedAt', null] }, null] },
                                        { $lte: ['$windowStartedAt', windowStartCutoff] },
                                    ],
                                },
                                1,
                                { $add: [{ $ifNull: ['$failedAttempts', 0] }, 1] },
                            ],
                        },
                    },
                },
                {
                    $set: {
                        blockedUntil: { $cond: [{ $gte: ['$failedAttempts', LOGIN_FAILURE_LIMIT] }, blockedUntil, null] },
                        expiresAt: new Date(now.getTime() + LOGIN_ATTEMPT_TTL_MS),
                    },
                },
            ],
            { upsert: true, new: true },
        ).exec();
    }

    async revokeGuestCode(id: string) {
        const revoked = await this.guestCodeModel.findByIdAndUpdate(id, { isActive: false }, { new: true });
        if (revoked) await this.authSessionModel.deleteOne({ _id: id }).exec();
        return revoked;
    }

    async deleteRevokedGuestCode(id: string) {
        if (!isValidObjectId(id)) throw new BadRequestException('Invalid guest code ID.');

        const deleted = await this.guestCodeModel.findOneAndDelete({ _id: id, isActive: false }).exec();
        if (deleted) return { message: 'Revoked guest code deleted successfully.' };

        const existing = await this.guestCodeModel.findById(id).select({ isActive: 1 }).lean().exec();
        if (!existing) throw new NotFoundException('Guest code not found.');
        throw new ConflictException('Only revoked guest codes can be permanently deleted.');
    }

    async listGuestCodes() {
        return this.guestCodeModel.find().sort({ createdAt: -1 }).exec();
    }
}
