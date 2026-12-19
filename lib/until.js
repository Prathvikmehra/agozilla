
const locales = require("./locale");
const fromNow = require("./fromNow");
const intl = require("./intl");

/**
 * Returns localized remaining time until a date.
 */
function until(date, options = {}) {
    const localeData = locales[options.locale] || locales.en;

    const target = new Date(date);

    if (isNaN(target.getTime())) {
        return localeData.invalidDate;
    }

    const now = options.now === undefined
        ? new Date()
        : new Date(options.now);

    if (isNaN(now.getTime())) {
        return localeData.invalidReferenceDate;
    }

    if (target <= now) {
        // Use Intl for expired dates when requested.
        if (intl.shouldUseIntl(options)) {
            const result = intl.formatRelative(
                target,
                now,
                options
            );

            return result === null
                ? localeData.invalidDate
                : result;
        }

        return localeData.alreadyPassed;
    }

    // Future dates use the existing relative-time engine.
    return fromNow(target, {
        ...options,
        now
    });
}

module.exports = until;
