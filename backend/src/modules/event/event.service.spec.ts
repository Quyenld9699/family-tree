import { Test } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { EventService } from './event.service.js';
import { Event } from './schemas/event.schema.js';
import { Person } from '../person/schemas/person.schema.js';
import { EventSourceType } from './constants.js';
import { TelegramService } from './telegram.service.js';

describe('EventService.syncPersonEvents', () => {
    let service: EventService;
    let eventModel: any;

    beforeEach(async () => {
        eventModel = {
            updateOne: jest.fn().mockResolvedValue({ upsertedCount: 1, modifiedCount: 0 }),
            deleteOne: jest.fn().mockResolvedValue({ deletedCount: 0 }),
        };
        const moduleRef = await Test.createTestingModule({
            providers: [
                EventService,
                { provide: getModelToken(Event.name), useValue: eventModel },
                { provide: getModelToken(Person.name), useValue: {} },
                { provide: TelegramService, useValue: { buildMessages: jest.fn(() => []), send: jest.fn().mockResolvedValue({ sent: 0 }) } },
            ],
        }).compile();
        service = moduleRef.get(EventService);
    });

    it('upserts a death (giỗ, lunar) event when person is dead with death date', async () => {
        await service.syncPersonEvents({
            _id: 'p1', name: 'Ông A', gender: 1, isDead: true, death: new Date(2020, 2, 10), birth: null,
        } as any);

        const deathCall = eventModel.updateOne.mock.calls.find(
            (c: any[]) => c[0].sourceType === EventSourceType.DEATH,
        );
        expect(deathCall).toBeDefined();
        expect(deathCall[0]).toEqual({ sourceType: EventSourceType.DEATH, sourcePersonId: 'p1' });
        expect(deathCall[1].$set.calendar).toBe('lunar');
        expect(deathCall[1].$set.title).toMatch(/^Giỗ bà Ông A \(\d{1,2}\/\d{1,2}( nhuận)?\)$/);
    });

    it('upserts a birth (sinh nhật, solar) event when person has birth date', async () => {
        await service.syncPersonEvents({
            _id: 'p1', name: 'Ông A', isDead: false, death: null, birth: new Date(1950, 7, 20),
        } as any);

        const birthCall = eventModel.updateOne.mock.calls.find(
            (c: any[]) => c[0].sourceType === EventSourceType.BIRTH,
        );
        expect(birthCall[1].$set.calendar).toBe('solar');
        expect(birthCall[1].$set.day).toBe(20);
        expect(birthCall[1].$set.month).toBe(8);
        expect(birthCall[1].$set.title).toBe('Sinh nhật Ông A');
    });

    it('deletes death event when person is not dead', async () => {
        await service.syncPersonEvents({
            _id: 'p1', name: 'Ông A', isDead: false, death: null, birth: null,
        } as any);
        expect(eventModel.deleteOne).toHaveBeenCalledWith({ sourceType: EventSourceType.DEATH, sourcePersonId: 'p1' });
    });
});

describe('EventService.update (auto-event guard)', () => {
    let service: EventService;
    let eventModel: any;

    const buildModule = async () => {
        const { Test } = await import('@nestjs/testing');
        const { getModelToken } = await import('@nestjs/mongoose');
        const moduleRef = await Test.createTestingModule({
            providers: [
                EventService,
                { provide: getModelToken(Event.name), useValue: eventModel },
                { provide: getModelToken(Person.name), useValue: {} },
                { provide: TelegramService, useValue: { buildMessages: jest.fn(() => []), send: jest.fn().mockResolvedValue({ sent: 0 }) } },
            ],
        }).compile();
        return moduleRef.get(EventService);
    };

    const validId = '507f1f77bcf86cd799439011';

    it('rejects changing a non-desc/isActive field on an auto (death) event', async () => {
        eventModel = {
            findById: jest.fn().mockReturnValue({ exec: jest.fn().mockResolvedValue({ _id: validId, sourceType: 'death' }) }),
            findByIdAndUpdate: jest.fn().mockReturnValue({ exec: jest.fn().mockResolvedValue({}) }),
        };
        service = await buildModule();
        await expect(service.update(validId, { day: 5 } as any)).rejects.toThrow();
        expect(eventModel.findByIdAndUpdate).not.toHaveBeenCalled();
    });

    it('allows updating desc on an auto event', async () => {
        eventModel = {
            findById: jest.fn().mockReturnValue({ exec: jest.fn().mockResolvedValue({ _id: validId, sourceType: 'birth' }) }),
            findByIdAndUpdate: jest.fn().mockReturnValue({ exec: jest.fn().mockResolvedValue({ _id: validId, desc: 'new' }) }),
        };
        service = await buildModule();
        await service.update(validId, { desc: 'new' } as any);
        expect(eventModel.findByIdAndUpdate).toHaveBeenCalledWith(validId, { desc: 'new' }, { new: true });
    });
});

describe('EventService.syncAll (orphan cleanup)', () => {
    let service: EventService;
    let eventModel: any;

    it('deletes auto-events whose person no longer exists', async () => {
        const persons = [{ _id: { toString: () => 'p1' }, name: 'A', isDead: false, death: null, birth: null }];
        eventModel = {
            updateOne: jest.fn().mockResolvedValue({}),
            deleteOne: jest.fn().mockResolvedValue({}),
            deleteMany: jest.fn().mockResolvedValue({}),
            find: jest.fn().mockReturnValue({
                exec: jest.fn().mockResolvedValue([
                    { _id: 'e1', sourceType: 'death', sourcePersonId: { toString: () => 'pX' } }, // orphan
                    { _id: 'e2', sourceType: 'birth', sourcePersonId: { toString: () => 'p1' } }, // valid
                ]),
            }),
        };
        const personModel = { find: jest.fn().mockReturnValue({ exec: jest.fn().mockResolvedValue(persons) }) };

        const { Test } = await import('@nestjs/testing');
        const { getModelToken } = await import('@nestjs/mongoose');
        const moduleRef = await Test.createTestingModule({
            providers: [
                EventService,
                { provide: getModelToken(Event.name), useValue: eventModel },
                { provide: getModelToken(Person.name), useValue: personModel },
                { provide: TelegramService, useValue: { buildMessages: jest.fn(() => []), send: jest.fn().mockResolvedValue({ sent: 0 }) } },
            ],
        }).compile();
        service = moduleRef.get(EventService);

        const res = await service.syncAll();
        expect(eventModel.deleteMany).toHaveBeenCalledWith({ _id: { $in: ['e1'] } });
        expect(res.deletedOrphans).toBe(1);
        expect(res.processed).toBe(1);
    });
});

describe('EventService.syncOnePerson', () => {
    const validId = '507f1f77bcf86cd799439011';

    const build = async (eventModel: any, personModel: any) => {
        const { Test } = await import('@nestjs/testing');
        const { getModelToken } = await import('@nestjs/mongoose');
        const moduleRef = await Test.createTestingModule({
            providers: [
                EventService,
                { provide: getModelToken(Event.name), useValue: eventModel },
                { provide: getModelToken(Person.name), useValue: personModel },
                { provide: TelegramService, useValue: { buildMessages: jest.fn(() => []), send: jest.fn().mockResolvedValue({ sent: 0 }) } },
            ],
        }).compile();
        return moduleRef.get(EventService);
    };

    it('throws when person not found', async () => {
        const personModel = { findById: jest.fn().mockReturnValue({ exec: jest.fn().mockResolvedValue(null) }) };
        const service = await build({}, personModel);
        await expect(service.syncOnePerson(validId)).rejects.toThrow();
    });

    it('syncs and returns ok when person found', async () => {
        const person = { _id: validId, name: 'A', gender: 0, isDead: false, death: null, birth: null };
        const eventModel = { updateOne: jest.fn().mockResolvedValue({}), deleteOne: jest.fn().mockResolvedValue({}) };
        const personModel = { findById: jest.fn().mockReturnValue({ exec: jest.fn().mockResolvedValue(person) }) };
        const service = await build(eventModel, personModel);
        const res = await service.syncOnePerson(validId);
        expect(res).toEqual({ ok: true });
        expect(personModel.findById).toHaveBeenCalledWith(validId);
    });
});

describe('EventService.resyncEvent', () => {
    const eventId = '507f1f77bcf86cd799439011';
    const personId = '507f1f77bcf86cd799439099';

    const build = async (eventModel: any, personModel: any) => {
        const { Test } = await import('@nestjs/testing');
        const { getModelToken } = await import('@nestjs/mongoose');
        const moduleRef = await Test.createTestingModule({
            providers: [
                EventService,
                { provide: getModelToken(Event.name), useValue: eventModel },
                { provide: getModelToken(Person.name), useValue: personModel },
                { provide: TelegramService, useValue: { buildMessages: jest.fn(() => []), send: jest.fn().mockResolvedValue({ sent: 0 }) } },
            ],
        }).compile();
        return moduleRef.get(EventService);
    };

    it('resyncing a DEATH event touches only the death event, not birth', async () => {
        // Person still has a birth date, but resync of the giỗ must NOT recreate the birthday event
        const person = { _id: personId, name: 'A', gender: 1, isDead: true, death: new Date(2020, 2, 10), birth: new Date(1950, 0, 1) };
        const eventModel = {
            findById: jest.fn().mockReturnValue({ exec: jest.fn().mockResolvedValue({ _id: eventId, sourceType: 'death', sourcePersonId: personId }) }),
            updateOne: jest.fn().mockResolvedValue({}),
            deleteOne: jest.fn().mockResolvedValue({}),
        };
        const personModel = { findById: jest.fn().mockReturnValue({ exec: jest.fn().mockResolvedValue(person) }) };
        const service = await build(eventModel, personModel);

        const res = await service.resyncEvent(eventId);
        expect(res).toEqual({ ok: true });
        // Exactly one updateOne, and it must be the DEATH event
        expect(eventModel.updateOne).toHaveBeenCalledTimes(1);
        expect(eventModel.updateOne.mock.calls[0][0]).toEqual({ sourceType: 'death', sourcePersonId: personId });
        // No birth upsert/delete happened
        expect(eventModel.deleteOne).not.toHaveBeenCalled();
    });

    it('rejects resync of a manual event', async () => {
        const eventModel = {
            findById: jest.fn().mockReturnValue({ exec: jest.fn().mockResolvedValue({ _id: eventId, sourceType: 'manual', sourcePersonId: null }) }),
        };
        const service = await build(eventModel, {});
        await expect(service.resyncEvent(eventId)).rejects.toThrow();
    });

    it('throws when event not found', async () => {
        const eventModel = { findById: jest.fn().mockReturnValue({ exec: jest.fn().mockResolvedValue(null) }) };
        const service = await build(eventModel, {});
        await expect(service.resyncEvent(eventId)).rejects.toThrow();
    });
});
