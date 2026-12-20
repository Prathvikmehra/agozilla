
const { getCalendarTimeParts } = require("./utils");

function getLocale(options = {}) {
    const requestedLocale = options.locale || "en";

    try {
        const canonicalLocale =
            Intl.getCanonicalLocales(requestedLocale)[0];

        if (!canonicalLocale) {
            return "en";
        }
        const supported =Intl.RelativeTimeFormat.supportedLocalesOf([
                canonicalLocale
            ]);
        return supported.length > 0
            ? supported[0]
            : "en";
    } catch {
        return "en";
    }
}

function getStyle(options = {}) {
    const requestedStyle = options.style ||
        (options.short ? "short" : "long");

    const validStyles = ["long", "short", "narrow"];

    return validStyles.includes(requestedStyle)
        ? requestedStyle
        : "long";
}

function getNumeric(options = {}) {
    return options.numeric === "auto"
        ? "auto"
        : "always";
}

// Use Intl mode when a developer requests a new locale
// or one of the new formatting options.
function shouldUseIntl(options = {}) {
    const legacyLocales = ["en", "es", "fr"];

    return (
        !legacyLocales.includes(options.locale || "en") ||
        options.style !== undefined ||
        options.numeric !== undefined ||
        options.weeks === true
    );
}

function createRelativeFormatter(options = {}) {
    return new Intl.RelativeTimeFormat(getLocale(options), {
        numeric: getNumeric(options),
        style: getStyle(options)
    });
}
// Convert calendar duration parts into ordered units.
function getUnits(timeParts, includeWeeks = false) {
    let days = timeParts.days;
    let weeks = 0;

    if (includeWeeks) {
        weeks = Math.floor(days / 7);
        days %= 7;
    }

    return [
        ["year", timeParts.years],
        ["month", timeParts.months],
        ["week", weeks],
        ["day", days],
        ["hour", timeParts.hours],
        ["minute", timeParts.minutes],
        ["second", timeParts.seconds]
    ];
}

// Format a date relative to another date.

function formatRelative(date, now, options = {}) {
    const inputDate = new Date(date);
    const referenceDate = new Date(now);

    if (
        isNaN(inputDate.getTime()) ||
        isNaN(referenceDate.getTime())
    ) {
        return null;
    }

    const differenceMs =
        inputDate.getTime() - referenceDate.getTime();

    const formatter = createRelativeFormatter(options);

    // Less than one second: use the natural "now" wording.
    if (Math.abs(differenceMs) < 1000) {
        const nowFormatter = new Intl.RelativeTimeFormat(
            getLocale(options),
            {
                numeric: "auto",
                style: getStyle(options)
            }
        );

        return nowFormatter.format(0, "second");
    }

    const timeParts = getCalendarTimeParts(
        inputDate,
        referenceDate
    );

    if (!timeParts) {
        return null;
    }

    const units = getUnits(timeParts, options.weeks);

    const largestUnit = units.find(
        ([unit, value]) => value > 0
    );

    if (!largestUnit) {
        return null;
    }

    const [unit, value] = largestUnit;

    const direction = Math.sign(differenceMs);

    return formatter.format(direction * value, unit);
}


// Format multiple duration units in the requested locale.
function formatDuration(timeParts, options = {}) {
    const locale = getLocale(options);
    const style = getStyle(options);

    const numberFormatterOptions = {
        style: "unit",
        unitDisplay: style
    };

    const units = getUnits(timeParts, options.weeks);

    const formattedUnits = units
        .filter(([unit, value]) => value > 0)
        .map(([unit, value]) => {
            const formatter = new Intl.NumberFormat(locale, {
                ...numberFormatterOptions,
                unit
            });

            return formatter.format(value);
        });

    if (formattedUnits.length === 0) {
        const formatter = new Intl.NumberFormat(locale, {
            ...numberFormatterOptions,
            unit: "second"
        });

        return formatter.format(0);
    }

    const maxUnits = options.maxUnits ?? 2;

    const visibleUnits = formattedUnits.slice(
        0,
        maxUnits
    );

    const listFormatter = new Intl.ListFormat(locale, {
        style,
        type: "unit"
    });

    return listFormatter.format(visibleUnits);
}

// Calculate calendar-day difference.
function getCalendarDayDifference(date, now) {
    const target = new Date(date);
    const reference = new Date(now);

    const targetDay = Date.UTC(
        target.getFullYear(),
        target.getMonth(),
        target.getDate()
    );

    const currentDay = Date.UTC(
        reference.getFullYear(),
        reference.getMonth(),
        reference.getDate()
    );

    return Math.round(
        (targetDay - currentDay) / (24 * 60 * 60 * 1000)
    );
}

// Format calendar descriptions in any supported locale.
function formatCalendar(date, now, options = {}) {
    const locale = getLocale(options);

    const inputDate = new Date(date);

    const difference = getCalendarDayDifference(
        inputDate,
        now
    );

    if (Math.abs(difference) <= 7) {
        const formatter = createRelativeFormatter({
            ...options,
            numeric: options.numeric || "auto"
        });

        return formatter.format(difference, "day");
    }

    return new Intl.DateTimeFormat(locale, {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    }).format(inputDate);
}

// Smart descriptions use natural words for nearby dates.
function formatSmart(date, now, options = {}) {
    const difference = getCalendarDayDifference(
        date,
        now
    );

    if (
        difference >= -1 &&
        difference <= 1
    ) {
        const formatter = createRelativeFormatter({
            ...options,
            numeric: options.numeric || "auto"
        });

        return formatter.format(difference, "day");
    }
    return formatRelative(date, now, options);
}

module.exports = {
    shouldUseIntl,
    formatRelative,
    formatDuration,
    formatCalendar,
    formatSmart
};