import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type AuthSessionDocument = HydratedDocument<AuthSession>;

@Schema({ timestamps: true })
export class AuthSession {
    // One active session per identity: admin account, registered user, or guest code.
    @Prop({ type: String })
    declare _id: string;

    @Prop({ required: true })
    sessionId: string;

    @Prop({ required: true })
    refreshTokenHash: string;

    @Prop()
    previousRefreshTokenHash?: string;

    @Prop({ required: true })
    username: string;

    @Prop({ required: true })
    role: string;

    @Prop({ required: true })
    expiresAt: Date;

    @Prop({ required: true })
    lastUsedAt: Date;
}

export const AuthSessionSchema = SchemaFactory.createForClass(AuthSession);
AuthSessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });
