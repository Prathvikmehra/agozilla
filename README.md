
# 🦖 Agozilla

> Lightweight, calendar-aware and international date and time formatting for JavaScript.

[![npm version](https://img.shields.io/npm/v/agozilla.svg)](https://www.npmjs.com/package/agozilla)
[![npm downloads](https://img.shields.io/npm/dw/agozilla.svg)](https://www.npmjs.com/package/agozilla)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![CI](https://github.com/Prathvikmehra/agozilla/actions/workflows/test.yml/badge.svg)](https://github.com/Prathvikmehra/agozilla/actions)

Agozilla is a lightweight, zero-runtime-dependency JavaScript library for formatting dates, relative time and durations.

It uses native JavaScript Internationalization APIs to support many locales without bundling translation dictionaries.

## Installation

```bash
npm install agozilla
```

## Quick Start

### CommonJS

```js
const agozilla = require("agozilla");

const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);

console.log(agozilla(oneHourAgo));
// 1 hour ago

console.log(agozilla.duration("2025-01-31", "2025-02-28"));
// 1 month

console.log(agozilla.smart(new Date()));
// Today
```

### ES Modules

```js
import agozilla from "agozilla";

console.log(
  agozilla.fromNow(new Date(Date.now() - 3600000))
);
// 1 hour ago
```

## Features

- Zero runtime dependencies
- Relative-time formatting for past and future dates
- Calendar-aware years and months
- Internationalization using native JavaScript Intl APIs
- Runtime-supported BCP 47 locales
- Natural relative terms such as yesterday and tomorrow
- Long, short and narrow formatting styles
- Optional week-based duration formatting
- Smart date descriptions
- Localized calendar descriptions
- Custom reference dates
- TypeScript declarations
- CommonJS and ES module support
- Compatible with modern bundlers

## Internationalization

Agozilla supports locales available in the JavaScript runtime's Intl implementation.

Examples include:

- English: `en`
- German: `de-DE`
- Spanish: `es-ES`
- French: `fr-FR`
- Hindi: `hi-IN`
- Japanese: `ja-JP`
- Arabic: `ar-EG`
- Brazilian Portuguese: `pt-BR`

Actual locale availability depends on the runtime's internationalization data. Invalid or unavailable locales fall back to English.

### German

```js
agozilla.fromNow(
  "2025-01-01T10:00:00Z",
  {
    locale: "de-DE",
    now: "2025-01-01T12:00:00Z"
  }
);
// vor 2 Stunden
```

### Hindi

```js
agozilla.fromNow(
  "2025-01-01T12:00:00Z",
  {
    locale: "hi-IN",
    numeric: "auto",
    now: "2025-01-02T12:00:00Z"
  }
);
// कल
```

## API Reference

### `agozilla(date, options?)`

Formats a date relative to the current time.

### `agozilla.fromNow(date, options?)`

Formats a date relative to the current time.

```js
agozilla.fromNow("2025-01-01T10:00:00Z", {
  locale: "de-DE",
  now: "2025-01-01T12:00:00Z"
});
// vor 2 Stunden
```

### `agozilla.duration(startDate, endDate, options?)`

Calculates the calendar-aware duration between two dates.

```js
agozilla.duration("2025-01-01", "2025-01-15", {
  locale: "de-DE",
  weeks: true
});
// 2 Wochen
```

### `agozilla.until(date, options?)`

Returns the remaining time until a future date.

```js
agozilla.until("2025-01-03T12:00:00Z", {
  locale: "de-DE",
  now: "2025-01-02T12:00:00Z"
});
// in 1 Tag
```

### `agozilla.smart(date, options?)`

Returns a friendly calendar description or relative-time description.

```js
agozilla.smart("2025-01-03T12:00:00Z", {
  locale: "de-DE",
  now: "2025-01-02T12:00:00Z"
});
// morgen
```

### `agozilla.calendar(date, options?)`

Returns a localized calendar description.

```js
agozilla.calendar("2025-01-01T12:00:00Z", {
  locale: "de-DE",
  now: "2025-01-02T12:00:00Z"
});
// gestern
```

## Options

| Option | Type | Description |
| --- | --- | --- |
| `locale` | `string` | BCP 47 locale identifier, such as `de-DE` or `hi-IN`. |
| `style` | `"long" \| "short" \| "narrow"` | Controls formatting length. |
| `numeric` | `"always" \| "auto"` | Uses numeric values or natural words where available. |
| `weeks` | `boolean` | Includes weeks in duration and relative-time output. |
| `short` | `boolean` | Legacy shorthand for short formatting. |
| `maxUnits` | `number` | Maximum number of duration units to display. |
| `now` | `string \| number \| Date` | Sets a custom reference date. |

### Formatting styles

```js
agozilla.fromNow(date, {
  locale: "en",
  style: "narrow"
});
// Example: 2h ago
```

### Natural wording

```js
agozilla.fromNow(date, {
  locale: "en",
  numeric: "auto"
});
// Example: yesterday
```

### Week-based durations

```js
agozilla.duration("2025-01-01", "2025-01-15", {
  weeks: true
});
// 2 weeks
```

For relative-time formatting through Intl, Agozilla uses the largest available time unit. Duration formatting can include multiple units.

## TypeScript

Agozilla includes TypeScript declarations for its public APIs and options.

```ts
import agozilla = require("agozilla");

const result: string = agozilla.fromNow(
  new Date(),
  {
    locale: "hi-IN",
    style: "long",
    numeric: "auto"
  }
);
```

## Contributing

Bug reports, feature requests and pull requests are welcome.

For larger changes, please open an issue before submitting a pull request.

## License

MIT © Prathvik Mehra
