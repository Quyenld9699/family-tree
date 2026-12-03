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
import { createHmac, randomBytes } from 'node:crypto';
import { GuestLoginAttempt, GuestLoginAttemptDocument } from './schemas/guest-login-attempt.schema.js';

@Injectable()
export class AuthService {
    constructor(
        private userService: UserService,
        private jwtService: JwtService,
        private configService: ConfigService,
        @InjectModel(GuestCode.name) private guestCodeModel: Model<GuestCodeDocument>,
        @InjectModel(GuestLoginAttempt.name) private guestLoginAttemptModel: Model<GuestLoginAttemptDocument>,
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

    async login(loginDto: LoginDto) {
        const user = await this.validateUser(loginDto.username, loginDto.password);
        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }
        const payload = { username: user.name, sub: user._id, role: user.role };
        return {
            access_token: this.jwtService.sign(payload),
            user: user,
        };
    }

    async loginGuest(code: string, ipAddress: string) {
        const ipHash = this.getIpHash(ipAddress);
        await this.assertGuestLoginAllowed(ipHash);

        const guestCode = await this.guestCodeModel.findOne({ code, isActive: true });
        if (!guestCode) {
            await this.recordGuestLoginFailure(ipHash);
            throw new UnauthorizedException('Invalid or expired code');
        }

        if (new Date() > guestCode.expiredAt) {
            await this.recordGuestLoginFailure(ipHash);
            throw new UnauthorizedException('Invalid or expired code');
        }

        await this.guestLoginAttemptModel.deleteOne({ _id: ipHash }).exec();

        // Determine role based on guest code configuration
        const role = guestCode.role === 'edit' ? UserRoles.EDITOR : UserRoles.GUEST;

        const payload = { username: 'Guest', sub: guestCode._id, role: role };
        return {
            access_token: this.jwtService.sign(payload),
            role: role,
        };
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

    private getIpHash(ipAddress: string): string {
        const secret = this.configService.get<string>('JWT_SECRET_KEY');
        if (!secret) throw new Error('JWT_SECRET_KEY is not configured in environment variables');
        return createHmac('sha256', secret).update(ipAddress).digest('hex');
    }

    private async assertGuestLoginAllowed(ipHash: string): Promise<void> {
        const attempt = await this.guestLoginAttemptModel.findById(ipHash).select({ blockedUntil: 1 }).lean().exec();
        if (attempt?.blockedUntil && attempt.blockedUntil.getTime() > Date.now()) {
            throw new HttpException('Too many invalid guest code attempts. Try again in 5 minutes.', HttpStatus.TOO_MANY_REQUESTS);
        }
    }

    private async recordGuestLoginFailure(ipHash: string): Promise<void> {
        const now = new Date();
        const windowStartCutoff = new Date(now.getTime() - 5 * 60 * 1000);
        const blockedUntil = new Date(now.getTime() + 5 * 60 * 1000);

        await this.guestLoginAttemptModel.findOneAndUpdate(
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
                        blockedUntil: { $cond: [{ $gte: ['$failedAttempts', 5] }, blockedUntil, null] },
                        expiresAt: new Date(now.getTime() + 10 * 60 * 1000),
                    },
                },
            ],
            { upsert: true, new: true },
        ).exec();
    }

    async revokeGuestCode(id: string) {
        return this.guestCodeModel.findByIdAndUpdate(id, { isActive: false }, { new: true });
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
