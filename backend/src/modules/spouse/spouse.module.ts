import { Module, forwardRef } from '@nestjs/common';
import { SpouseService } from './spouse.service.js';
import { SpouseController } from './spouse.controller.js';
import { MongooseModule } from '@nestjs/mongoose';
import { Spouse, SpouseSchema } from './schemas/spouse.schema.js';
import { ParentChildModule } from '../parent-child/parent-child.module.js';

@Module({
    imports: [MongooseModule.forFeature([{ name: Spouse.name, schema: SpouseSchema }]), forwardRef(() => ParentChildModule)],
    controllers: [SpouseController],
    providers: [SpouseService],
    exports: [SpouseService],
})
export class SpouseModule {}
