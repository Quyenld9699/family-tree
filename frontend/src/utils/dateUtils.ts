export type DateValue = Date | string | null | undefined;

function toDateParts(value: DateValue): { year: number; month: number; day: number } | null {
    if (!value) return null;

    if (typeof value === 'string') {
        const isoDate = value.match(/^(\d{4})-(\d{2})-(\d{2})/);
        if (isoDate) {
            const [, year, month, day] = isoDate;
            const date = new Date(0);
            date.setUTCHours(0, 0, 0, 0);
            date.setUTCFullYear(Number(year), Number(month) - 1, Number(day));
            if (date.getUTCFullYear() === Number(year) && date.getUTCMonth() === Number(month) - 1 && date.getUTCDate() === Number(day)) {
                return { year: Number(year), month: Number(month), day: Number(day) };
            }
            return null;
        }
        const parsed = new Date(value);
        if (Number.isNaN(parsed.getTime())) return null;
        value = parsed;
    }

    if (Number.isNaN(value.getTime())) return null;
    return { year: value.getUTCFullYear(), month: value.getUTCMonth() + 1, day: value.getUTCDate() };
}

export function formatDateDdMmYyyy(value: DateValue): string {
    const parts = toDateParts(value);
    if (!parts) return '';
    return `${String(parts.day).padStart(2, '0')}/${String(parts.month).padStart(2, '0')}/${String(parts.year).padStart(4, '0')}`;
}

export function formatDateTimeDdMmYyyy(value: DateValue): string {
    if (!value) return '';
    const date = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(date.getTime())) return '';

    const datePart = `${String(date.getDate()).padStart(2, '0')}/${String(date.getMonth() + 1).padStart(2, '0')}/${String(date.getFullYear()).padStart(4, '0')}`;
    const timePart = `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
    return `${datePart} ${timePart}`;
}

/** Returns an ISO date (YYYY-MM-DD), an empty string for blank input, or null for invalid input. */
export function parseDdMmYyyy(value: string): string | null {
    if (!value) return '';
    const match = value.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (!match) return null;

    const [, dayText, monthText, yearText] = match;
    const day = Number(dayText);
    const month = Number(monthText);
    const year = Number(yearText);
    if (year < 1 || month < 1 || month > 12 || day < 1) return null;

    const date = new Date(0);
    date.setUTCHours(0, 0, 0, 0);
    date.setUTCFullYear(year, month - 1, day);
    if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;

    return `${yearText}-${monthText}-${dayText}`;
}
