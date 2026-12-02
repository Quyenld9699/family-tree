import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Event } from './schemas/event.schema.js';
import { Person } from '../person/schemas/person.schema.js';
import { CreateEventDto } from './dto/create-event.dto.js';
import { UpdateEventDto } from './dto/update-event.dto.js';
import { EventSourceType, EventCalendar, EventTrigger } from './constants.js';
import { TelegramService } from './telegram.service.js';
import { solarToLunarParts } from './utils/lunarParts.js';
import { nextOccurrence, getActiveTriggers, daysUntil, getWeekdayLabel } from './utils/eventOccurrence.js';

@Injectable()
export class EventService {
    constructor(
        @InjectModel(Event.name) private readonly eventModel: Model<Event>,
        @InjectModel(Person.name) private readonly personModel: Model<Person>,
        private readonly telegram: TelegramService,
    ) {}

    // ---------- Sync từ Person (Cách A) ----------
    /** Đồng bộ riêng event GIỖ của 1 người (tạo/cập nhật nếu đã mất, xóa nếu không). */
    private async syncDeathEvent(person: any): Promise<void> {
        const pid = person._id;
        if (person.isDead && person.death) {
            const parts = solarToLunarParts(new Date(person.death));
            const honorific = person.gender === 1 ? 'bà' : 'ông';
            const leap = parts.isLeapMonth ? ' nhuận' : '';
            await this.eventModel.updateOne(
                { sourceType: EventSourceType.DEATH, sourcePersonId: pid },
                {
                    $set: {
                        calendar: EventCalendar.LUNAR,
                        day: parts.day,
                        month: parts.month,
                        isLeapMonth: parts.isLeapMonth,
                        title: `Giỗ ${honorific} ${person.name} (${parts.day}/${parts.month}${leap})`,
                    },
                    $setOnInsert: { isActive: true },
                },
                { upsert: true },
            );
        } else {
            await this.eventModel.deleteOne({ sourceType: EventSourceType.DEATH, sourcePersonId: pid });
        }
    }

    /** Đồng bộ riêng event SINH NHẬT của 1 người (tạo/cập nhật nếu có ngày sinh, xóa nếu không). */
    private async syncBirthEvent(person: any): Promise<void> {
        const pid = person._id;
        if (person.birth) {
            const d = new Date(person.birth);
            await this.eventModel.updateOne(
                { sourceType: EventSourceType.BIRTH, sourcePersonId: pid },
                {
                    $set: {
                        calendar: EventCalendar.SOLAR,
                        day: d.getDate(),
                        month: d.getMonth() + 1,
                        isLeapMonth: false,
                        title: `Sinh nhật ${person.name}`,
                    },
                    $setOnInsert: { isActive: true },
                },
                { upsert: true },
            );
        } else {
            await this.eventModel.deleteOne({ sourceType: EventSourceType.BIRTH, sourcePersonId: pid });
        }
    }

    async syncPersonEvents(person: any): Promise<void> {
        await this.syncDeathEvent(person);
        await this.syncBirthEvent(person);
    }

    /** Đồng bộ lại CHỈ 1 auto-event (theo loại của chính nó), không đụng event khác của người đó. */
    async resyncEvent(eventId: string): Promise<{ ok: true }> {
        if (!Types.ObjectId.isValid(eventId)) throw new NotFoundException(`Invalid event ID: ${eventId}`);
        const event = await this.eventModel.findById(eventId).exec();
        if (!event) throw new NotFoundException(`Event ${eventId} not found`);
        if (event.sourceType === EventSourceType.MANUAL || !event.sourcePersonId) {
            throw new BadRequestException('Chỉ auto-event (giỗ/sinh nhật) mới đồng bộ lại được');
        }
        const person = await this.personModel.findById(event.sourcePersonId).exec();
        if (!person) throw new NotFoundException(`Person ${event.sourcePersonId} not found`);
        if (event.sourceType === EventSourceType.DEATH) {
            await this.syncDeathEvent(person);
        } else {
            await this.syncBirthEvent(person);
        }
        return { ok: true };
    }

    async removePersonEvents(personId: string): Promise<void> {
        await this.eventModel.deleteMany({ sourcePersonId: personId });
    }

    async syncOnePerson(personId: string): Promise<{ ok: true }> {
        if (!Types.ObjectId.isValid(personId)) throw new NotFoundException(`Invalid person ID: ${personId}`);
        const person = await this.personModel.findById(personId).exec();
        if (!person) throw new NotFoundException(`Person ${personId} not found`);
        await this.syncPersonEvents(person);
        return { ok: true };
    }

    async syncAll(): Promise<{ processed: number; deletedOrphans: number }> {
        const persons = await this.personModel.find().exec();
        const validIds = new Set(persons.map((p: any) => p._id.toString()));

        for (const p of persons) {
            await this.syncPersonEvents(p);
        }

        const autoEvents = await this.eventModel.find({ sourceType: { $in: [EventSourceType.DEATH, EventSourceType.BIRTH] } }).exec();
        const orphanIds = autoEvents
            .filter((e) => {
                const sid = e.sourcePersonId ? e.sourcePersonId.toString() : null;
                return !sid || !validIds.has(sid);
            })
            .map((e) => e._id);
        if (orphanIds.length > 0) {
            await this.eventModel.deleteMany({ _id: { $in: orphanIds } });
        }
        return { processed: persons.length, deletedOrphans: orphanIds.length };
    }

    // ---------- CRUD ----------
    async create(dto: CreateEventDto): Promise<Event> {
        return this.eventModel.create({ ...dto, sourceType: EventSourceType.MANUAL, sourcePersonId: null });
    }

    async findAll(): Promise<any[]> {
        const today = new Date();
        const events = await this.eventModel.find().lean().exec();
        return events
            .map((e) => ({ ...e, nextOccurrence: nextOccurrence(e as any, today) }))
            .sort((a, b) => {
                if (!a.nextOccurrence) return 1;
                if (!b.nextOccurrence) return -1;
                return a.nextOccurrence.getTime() - b.nextOccurrence.getTime();
            });
    }

    async update(id: string, dto: UpdateEventDto): Promise<Event> {
        if (!Types.ObjectId.isValid(id)) throw new NotFoundException(`Invalid event ID: ${id}`);
        const event = await this.eventModel.findById(id).exec();
        if (!event) throw new NotFoundException(`Event ${id} not found`);

        if (event.sourceType !== EventSourceType.MANUAL) {
            const providedKeys = Object.keys(dto).filter((k) => (dto as any)[k] !== undefined);
            if (providedKeys.some((k) => k !== 'desc' && k !== 'isActive')) {
                throw new BadRequestException('Auto-event chỉ cho phép sửa desc/isActive');
            }
            const allowed: UpdateEventDto = {};
            if (dto.desc !== undefined) allowed.desc = dto.desc;
            if (dto.isActive !== undefined) allowed.isActive = dto.isActive;
            return this.eventModel.findByIdAndUpdate(id, allowed, { new: true }).exec();
        }
        return this.eventModel.findByIdAndUpdate(id, dto, { new: true }).exec();
    }

    async remove(id: string): Promise<{ message: string }> {
        if (!Types.ObjectId.isValid(id)) throw new NotFoundException(`Invalid event ID: ${id}`);
        const deleted = await this.eventModel.findByIdAndDelete(id).exec();
        if (!deleted) throw new NotFoundException(`Event ${id} not found`);
        return { message: `Event ${id} deleted` };
    }

    // ---------- Notifications (FE + Telegram dùng chung) ----------
    async getNotifications(): Promise<any[]> {
        const today = new Date();
        const events = await this.eventModel.find({ isActive: true }).lean().exec();
        const result = [];
        for (const e of events) {
            const occ = nextOccurrence(e as any, today);
            if (!occ) continue;
            const d = daysUntil(occ, today);
            if (d < 0 || d > 30) continue;
            result.push({ event: e, occurrenceSolar: occ, daysUntil: d, weekdayOfOccurrence: getWeekdayLabel(occ) });
        }
        result.sort((a, b) => a.daysUntil - b.daysUntil);
        return result;
    }

    private triggerLabel(t: EventTrigger): string {
        switch (t) {
            case EventTrigger.DAY_OF:
                return '🔔 HÔM NAY';
            case EventTrigger.ONE_DAY:
                return 'Còn 1 ngày';
            case EventTrigger.ONE_WEEK:
                return 'Còn 1 tuần';
            case EventTrigger.ONE_MONTH:
                return 'Còn 1 tháng';
            case EventTrigger.WEEK_START:
                return 'Đầu tuần có sự kiện';
            default:
                return '';
        }
    }

    async runDailyNotify(): Promise<{ events: number; sent: number }> {
        const today = new Date();
        const events = await this.eventModel.find({ isActive: true }).lean().exec();
        const ICON: Record<string, string> = { death: '🕯️', birth: '🎂', manual: '📅' };

        const blocks: string[] = [];
        for (const e of events) {
            const triggers = getActiveTriggers(e as any, today);
            if (triggers.length === 0) continue;
            const occ = nextOccurrence(e as any, today);
            const occStr = occ ? `${occ.getDate()}/${occ.getMonth() + 1}/${occ.getFullYear()}` : '';
            const weekday = occ ? getWeekdayLabel(occ) : '';
            const d = occ ? daysUntil(occ, today) : null;
            const labels = triggers
                .map((t) => this.triggerLabel(t))
                .filter(Boolean)
                .join(' · ');
            const icon = ICON[(e as any).sourceType] ?? '📅';
            blocks.push(`${icon} <b>${(e as any).title}</b>\nNgày: ${occStr} (${weekday}) — còn ${d} ngày\n${labels}`);
        }
        if (blocks.length === 0) return { events: 0, sent: 0 };

        const header = `📅 <b>Lịch sự kiện dòng họ — ${today.getDate()}/${today.getMonth() + 1}/${today.getFullYear()}</b>`;
        const messages = this.telegram.buildMessages(blocks, header);
        const { sent } = await this.telegram.send(messages);
        return { events: blocks.length, sent };
    }
}
