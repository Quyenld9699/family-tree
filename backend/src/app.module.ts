import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { UserModule } from './modules/user/user.module.js';
import { PersonModule } from './modules/person/person.module.js';
import { SpouseModule } from './modules/spouse/spouse.module.js';
import { ParentChildModule } from './modules/parent-child/parent-child.module.js';
import { GalleryModule } from './modules/gallery/gallery.module.js';
import { AuthModule } from './modules/auth/auth.module.js';
import { EventModule } from './modules/event/event.module.js';

@Module({
    imports: [
        UserModule,
        AuthModule,
        PersonModule,
        SpouseModule,
        ParentChildModule,
        GalleryModule,
        EventModule,
        ConfigModule.forRoot({ isGlobal: true, envFilePath: ['.env', '.env.local'] }),
        MongooseModule.forRootAsync({
            imports: [ConfigModule],
            useFactory: async (configService: ConfigService) => ({
                uri: configService.get<string>('MONGODB_URI'),
            }),
            inject: [ConfigService],
        }),
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule {}
