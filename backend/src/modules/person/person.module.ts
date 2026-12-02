import { Module } from '@nestjs/common';
import { PersonService } from './person.service.js';
import { PersonController } from './person.controller.js';
import { MongooseModule } from '@nestjs/mongoose';
import { Person, PersonSchema } from './schemas/person.schema.js';
import { SpouseModule } from '../spouse/spouse.module.js';
import { ParentChildModule } from '../parent-child/parent-child.module.js';
import { EventModule } from '../event/event.module.js';

@Module({
    imports: [MongooseModule.forFeature([{ name: Person.name, schema: PersonSchema }]), SpouseModule, ParentChildModule, EventModule],
    controllers: [PersonController],
    providers: [PersonService],
    exports: [PersonService],
})
export class PersonModule {}
