import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type GuestLoginAttemptDocument = HydratedDocument<GuestLoginAttempt>;

@Schema({ timestamps: true })
export class GuestLoginAttempt {
    // HMAC of the client IP; using it as _id also guarantees one counter per IP.
    @Prop({ type: String })
    declare _id: string;

    @Prop({ required: true })
    windowStartedAt: Date;

    @Prop({ required: true, default: 0 })
    failedAttempts: number;

    @Prop()
    blockedUntil?: Date;

    @Prop({ required: true })
    expiresAt: Date;
}

export const GuestLoginAttemptSchema = SchemaFactory.createForClass(GuestLoginAttempt);
GuestLoginAttemptSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });
