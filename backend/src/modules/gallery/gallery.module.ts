import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { GalleryController } from './gallery.controller.js';
import { GalleryService } from './gallery.service.js';
import { Gallery, GallerySchema } from './schemas/gallery.schema.js';
import { CloudinaryModule } from '../cloudinary/cloudinary.module.js';
import { Person, PersonSchema } from '../person/schemas/person.schema.js';

@Module({
    imports: [
        MongooseModule.forFeature([
            { name: Gallery.name, schema: GallerySchema },
            { name: Person.name, schema: PersonSchema },
        ]),
        CloudinaryModule,
    ],
    controllers: [GalleryController],
    providers: [GalleryService],
})
export class GalleryModule {}
