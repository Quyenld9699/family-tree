import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument, Types } from 'mongoose';
import { Person } from '../../person/schemas/person.schema.js';
import { Spouse } from '../../spouse/schemas/spouse.schema.js';

export type ParentChildDocument = HydratedDocument<ParentChild>;

@Schema({ timestamps: true })
export class ParentChild {
    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Spouse.name, required: true })
    parent: mongoose.Schema.Types.ObjectId;

    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Person.name, required: true })
    child: mongoose.Schema.Types.ObjectId;

    @Prop({ default: false })
    isAdopted: boolean;
}

export const ParentChildSchema = SchemaFactory.createForClass(ParentChild);
