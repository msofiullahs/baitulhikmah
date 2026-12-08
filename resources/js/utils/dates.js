const timeZone = 'Asia/Jakarta';

const calendarDate = new Intl.DateTimeFormat('id-ID', {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
});

const jakartaDate = new Intl.DateTimeFormat('en-CA', {
    day: '2-digit', month: '2-digit', year: 'numeric', timeZone,
});

const jakartaTimestamp = new Intl.DateTimeFormat('id-ID', {
    day: 'numeric', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit', timeZone,
});

const jakartaDay = new Intl.DateTimeFormat('id-ID', {
    day: 'numeric', month: 'short', year: 'numeric', timeZone,
});

export function formatCalendarDate(value, options) {
    if (!value) return '-';

    // Calendar fields may also arrive as legacy ISO timestamps at midnight.
    const date = new Date(value.slice(0, 10) + 'T00:00:00Z');
    return options
        ? new Intl.DateTimeFormat('id-ID', { ...options, timeZone: 'UTC' }).format(date)
        : calendarDate.format(date);
}

export function jakartaDateInput(value = new Date()) {
    const parts = Object.fromEntries(jakartaDate.formatToParts(new Date(value))
        .map(({ type, value }) => [type, value]));

    return [parts.year, parts.month, parts.day].join('-');
}

export function formatJakartaTimestamp(value, { dateOnly = false } = {}) {
    if (!value) return '-';

    return (dateOnly ? jakartaDay : jakartaTimestamp).format(new Date(value));
}

export function formatJakartaAppointment(value) {
    return value ? formatJakartaTimestamp(value + '+07:00') : '-';
}
