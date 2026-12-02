import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Event, EventSchema } from './schemas/event.schema.js';
import { Person, PersonSchema } from '../person/schemas/person.schema.js';
import { EventService } from './event.service.js';
import { EventController } from './event.controller.js';
import { TelegramService } from './telegram.service.js';

@Module({
    imports: [
        MongooseModule.forFeature([
            { name: Event.name, schema: EventSchema },
            { name: Person.name, schema: PersonSchema },
        ]),
    ],
    controllers: [EventController],
    providers: [EventService, TelegramService],
    exports: [EventService],
})
export class EventModule {}
