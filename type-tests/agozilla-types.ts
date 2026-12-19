import agozilla from "../index";

const referenceDate = new Date("2026-01-01T14:00:00Z");

agozilla(referenceDate, {
    locale: "es",
    now: referenceDate
});

agozilla.fromNow(referenceDate, {
    locale: "fr",
    now: referenceDate
});

agozilla.duration(
    "2020-01-01",
    "2025-01-01",
    { locale: "es" }
);

agozilla.until(referenceDate, {
    locale: "en",
    now: referenceDate
});

agozilla.smart(referenceDate, {
    locale: "es",
    now: referenceDate
});

agozilla.calendar(referenceDate, {
    locale: "fr",
    now: referenceDate
});



// German relative time
const germanTime: string = agozilla.fromNow(
    "2025-01-01T10:00:00Z",
    {
        locale: "de-DE",
        style: "long",
        numeric: "auto",
        now: "2025-01-02T10:00:00Z"
    }
);

// Hindi duration with weeks
const hindiDuration: string = agozilla.duration(
    "2025-01-01",
    "2025-01-15",
    {
        locale: "hi-IN",
        style: "short",
        weeks: true
    }
);

// Japanese calendar formatting
const japaneseCalendar: string = agozilla.calendar(
    new Date(),
    {
        locale: "ja-JP",
        style: "narrow",
        numeric: "auto"
    }
);

// Arabic smart formatting
const arabicSmart: string = agozilla.smart(
    new Date(),
    {
        locale: "ar-EG",
        numeric: "auto"
    }
);

// Portuguese countdown-style remaining time
const portugueseUntil: string = agozilla.until(
    "2027-01-01",
    {
        locale: "pt-BR",
        style: "long",
        now: new Date()
    }
);
