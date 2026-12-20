
const intl = require("../lib/intl");

describe("Internationalization engine", () => {
    describe("shouldUseIntl()", () => {
        test("keeps existing default behavior", () => {
            expect(intl.shouldUseIntl()).toBe(false);
        });

        test("keeps existing English behavior", () => {
            expect(
                intl.shouldUseIntl({ locale: "en" })
            ).toBe(false);
        });

        test("enables Intl for new locales", () => {
            expect(
                intl.shouldUseIntl({ locale: "de-DE" })
            ).toBe(true);
        });

        test("enables Intl when style is provided", () => {
            expect(
                intl.shouldUseIntl({ style: "narrow" })
            ).toBe(true);
        });

        test("enables Intl when numeric is provided", () => {
            expect(
                intl.shouldUseIntl({ numeric: "auto" })
            ).toBe(true);
        });
    });

    describe("formatRelative()", () => {
        test("formats yesterday naturally", () => {
            expect(
                intl.formatRelative(
                    "2025-01-01T12:00:00Z",
                    "2025-01-02T12:00:00Z",
                    { numeric: "auto" }
                )
            ).toBe("yesterday");
        });

        test("formats tomorrow naturally", () => {
            expect(
                intl.formatRelative(
                    "2025-01-02T12:00:00Z",
                    "2025-01-01T12:00:00Z",
                    { numeric: "auto" }
                )
            ).toBe("tomorrow");
        });

        test("supports German relative formatting", () => {
            const expected = new Intl.RelativeTimeFormat(
                "de-DE",
                { numeric: "always" }
            ).format(-2, "hour");

            expect(
                intl.formatRelative(
                    "2025-01-01T10:00:00Z",
                    "2025-01-01T12:00:00Z",
                    { locale: "de-DE" }
                )
            ).toBe(expected);
        });

        test("returns null for invalid dates", () => {
            expect(
                intl.formatRelative(
                    "invalid",
                    "2025-01-01"
                )
            ).toBeNull();
        });
    });

    describe("formatDuration()", () => {
        test("formats hours using the selected locale", () => {
            const expected = new Intl.NumberFormat("de-DE", {
                style: "unit",
                unit: "hour",
                unitDisplay: "long"
            }).format(2);

            expect(
                intl.formatDuration({
                    years: 0,
                    months: 0,
                    days: 0,
                    hours: 2,
                    minutes: 0,
                    seconds: 0
                }, { locale: "de-DE" })
            ).toBe(expected);
        });

        test("supports week formatting", () => {
            expect(
                intl.formatDuration({
                    years: 0,
                    months: 0,
                    days: 14,
                    hours: 0,
                    minutes: 0,
                    seconds: 0
                }, { weeks: true })
            ).toBe("2 weeks");
        });

        test("supports narrow formatting", () => {
            const expected = new Intl.NumberFormat("en", {
                style: "unit",
                unit: "hour",
                unitDisplay: "narrow"
            }).format(2);

            expect(
                intl.formatDuration({
                    years: 0,
                    months: 0,
                    days: 0,
                    hours: 2,
                    minutes: 0,
                    seconds: 0
                }, { style: "narrow" })
            ).toBe(expected);
        });
    });

    describe("formatCalendar()", () => {
        test("formats yesterday in the selected locale", () => {
            const expected = new Intl.RelativeTimeFormat(
                "de-DE",
                { numeric: "auto" }
            ).format(-1, "day");

            expect(
                intl.formatCalendar(
                    "2025-01-01T12:00:00Z",
                    "2025-01-02T12:00:00Z",
                    { locale: "de-DE" }
                )
            ).toBe(expected);
        });
    });

    test("falls back to English for invalid locale identifiers", () => {
        expect(
            intl.formatRelative(
                "2025-01-01T10:00:00Z",
                "2025-01-01T12:00:00Z",
                { locale: "not_a_locale" }
            )
        ).toBe("2 hours ago");
    });

    test("falls back to English for unavailable locales", () => {
        expect(
            intl.formatRelative(
                "2025-01-01T10:00:00Z",
                "2025-01-01T12:00:00Z",
                { locale: "zz-ZZ" }
            )
        ).toBe("2 hours ago");
    });

    test("uses long style for an invalid style", () => {
        expect(
            intl.formatRelative(
                "2025-01-01T10:00:00Z",
                "2025-01-01T12:00:00Z",
                { style: "invalid" }
            )
        ).toBe("2 hours ago");
    });

    describe("formatSmart()", () => {
        test("formats tomorrow naturally", () => {
            expect(
                intl.formatSmart(
                    "2025-01-02T12:00:00Z",
                    "2025-01-01T12:00:00Z",
                    { numeric: "auto" }
                )
            ).toBe("tomorrow");
        });
    });

    test("correctly formats recent past timestamps", () => {
        const expected = new Intl.RelativeTimeFormat("en", {
            numeric: "always"
        }).format(-2, "second");

        expect(
            intl.formatRelative(
                "2025-01-01T12:00:00Z",
                "2025-01-01T12:00:02Z"
            )
        ).toBe(expected);
    });

    test("correctly formats recent future timestamps", () => {
        const expected = new Intl.RelativeTimeFormat("en", {
            numeric: "always"
        }).format(2, "second");

        expect(
            intl.formatRelative(
                "2025-01-01T12:00:02Z",
                "2025-01-01T12:00:00Z"
            )
        ).toBe(expected);
    });

    test("formats the exact reference time as now", () => {
        expect(
            intl.formatRelative(
                "2025-01-01T12:00:00Z",
                "2025-01-01T12:00:00Z"
            )
        ).toBe("now");
    });
});