
export type AgozillaStyle = "long" | "short" | "narrow";

export type AgozillaNumeric = "always" | "auto";

export interface AgozillaOptions {
    short?: boolean;
    maxUnits?: number;

    // BCP 47 locale, e.g. en, de-DE, hi-IN, ja-JP
    locale?: string;

    // Intl formatting options
    style?: AgozillaStyle;
    numeric?: AgozillaNumeric;

    // Include weeks in duration and relative-time output
    weeks?: boolean;
}

export interface AgozillaRelativeOptions extends AgozillaOptions {
    now?: string | number | Date;
}

interface Agozilla {
    (
        dateString: string | Date,
        options?: AgozillaRelativeOptions
    ): string;

    fromNow(
        dateString: string | Date,
        options?: AgozillaRelativeOptions
    ): string;

    duration(
        startDate: string | Date,
        endDate: string | Date,
        options?: AgozillaOptions
    ): string;

    until(
        date: string | Date,
        options?: AgozillaRelativeOptions
    ): string;

    smart(
        date: string | Date,
        options?: AgozillaRelativeOptions
    ): string;

    calendar(
        date: string | Date,
        options?: AgozillaRelativeOptions
    ): string;
}

declare const agozilla: Agozilla;

export = agozilla;
