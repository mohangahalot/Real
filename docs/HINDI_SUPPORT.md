# Hindi interface and input validation

Issue 1 adds an English/Hindi language switch to `index.html` and refines input validation messages so every invalid input reports a specific error in both languages. English (`en`) remains the default language. `finance.html`, `pay.html`, and `cpc8.html` are unchanged and remain English-only.

## Translation architecture (`i18n.mjs`)

`i18n.mjs` stores the translation dictionary and lookup helpers with no external dependencies:

- `DEFAULT_LANG` — set to `'en'`.
- `translations` — structured dictionaries for `'en'` and `'hi'` covering:
  - `langLabel` and `pageTitle`
  - `static` keys for the header tagline, title, subtitle, disclaimer, navigation links, and footer text/links
  - `calculate` button text
  - `tools` entries (`increment`, `allowance`, `budget`, `weightedBid`) with calculator titles, field labels, placeholders, and `formatResult(value, fmt)` formatters (including `Undefined (zero grant)` / `अपरिभाषित (शून्य अनुदान)`)
  - `errors.exact`, `errors.fields`, and `errors.rangeError` for validation and calculation errors
- `normalizeLang(lang)` and `getTranslations(lang)` — fall back to `'en'` for unsupported language codes.
- `translateError(message, lang)` — maps exact validation/domain error strings and `<Field> must be a non-negative number up to 1 trillion` range errors to Hindi when `lang` is `'hi'`.

## Integration in `index.html` and `app.mjs`

- **`index.html`** adds a `role="group"` language switcher in `<header>` (`data-i18n-aria-label="langLabel"`) containing `English` (`data-lang="en"`, `aria-pressed="true"`) and `हिन्दी` (`data-lang="hi"`, `aria-pressed="false"`). Static user-visible elements carry `data-i18n` attributes, with the footer notice wrapped in a `<span>` so links remain intact when text updates.
- **`app.mjs`** exports `initApp(doc)` (auto-invoked in browser environments when `document` is defined):
  - Updates `document.documentElement.lang` (`en` or `hi`), `document.title`, all `[data-i18n]` elements, `[data-i18n-aria-label]` attributes, and `[data-lang]` `aria-pressed` states on switch.
  - Renders each field's label inside a `<span>` within `<label>`, so switching languages updates headings, labels, placeholders, and submit buttons in place without clearing `<input>` values.
  - Tracks each calculator's latest `lastState` (`result` or `error`) and re-renders `<output aria-live="polite">` in the active language while keeping `calc.mjs` arithmetic and `en-IN` number formatting unchanged.

## Input validation improvements

Previously, `calc.mjs` threw `<Name> must be a non-negative number up to 1 trillion` for every invalid value, including alphabetic characters and blank fields. Both `calc.mjs` and `app.mjs` now distinguish failure types cleanly:

| Condition | English message | Hindi translation |
| --- | --- | --- |
| Empty or whitespace-only field | `This field is required.` | `यह फ़ील्ड आवश्यक है।` |
| Letters or non-numeric characters (or incomplete comma-separated entry) | `Only numbers are allowed.` | `केवल संख्याएँ अनुमत हैं।` |
| Negative number | `Negative values are not allowed.` | `ऋणात्मक मान अनुमत नहीं हैं।` |
| Decimal in integer-only pay matrix fields (`Ordered pay cells`, `Current basic pay`) | `Only whole numbers are allowed.` | `केवल पूर्ण संख्याएँ अनुमत हैं।` |
| Value exceeding `1e12` | `<Field> must be a non-negative number up to 1 trillion` | `<क्षेत्र> का मान 1 ट्रिलियन तक की गैर-ऋणात्मक संख्या होना चाहिए` |

- **`calc.mjs`** updates `number(v, name)` to emit the specific empty, non-numeric, negative, and `> 1e12` messages while keeping existing calculation formulas, valid-input behavior, and domain checks (`Pay cells must be strictly increasing`, `No next cell in supplied matrix`, `Rate cannot exceed 100%`, `Supply equal non-empty lists`, `Weights must total 100`).
- **`app.mjs`** adds `validateField(raw, { name, isList, integerOnly })` so fields are validated in form order before calculation, sets `form.noValidate = true` (keeping `input.required = true` for accessibility) so empty fields display translated errors in `<output>`, and enforces `integerOnly` on the `Pay matrix increment` inputs while still accepting decimals for allowance rate/pay/ceiling, budget grant/expenditure, and weighted bid prices/weights.
- Numeric placeholders remain ASCII digits (for example `44900,46200,47600`) because `Number()` parses ASCII numerals.

## Tests (`tests.mjs`)

`tests.mjs` keeps all 16 original `calc.mjs` tests and adds 7 tests covering:

- Default language (`en`) and unsupported-language fallback
- Structural parity between `translations.en` and `translations.hi`
- `index.html` `data-i18n` and language-button coverage
- Hindi translation of all `calc.mjs` validation and domain error messages
- In-memory DOM integration via `initApp`: `lang` attribute switching, static/dynamic text updates, input preservation, result invariance, and switching back to English
- `validateField` unit checks for required, non-numeric, negative, and integer-only cases
- UI validation error display and live language switching across all four error types in English and Hindi

`npm test` (`node --test tests.mjs finance.test.mjs pay.test.mjs cpc8.test.mjs`) passes all 90 tests (83 existing + 7 new).

## Files added and modified

- **Added:** `i18n.mjs`, `docs/HINDI_SUPPORT.md`
- **Modified:** `index.html`, `app.mjs`, `calc.mjs`, `tests.mjs`
