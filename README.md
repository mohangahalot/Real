# OpenGov India

An independent, MIT-licensed toolkit for transparent public-administration arithmetic. Not affiliated with any government body.

## Quick start
Run `python3 -m http.server 8000` in this directory and open http://localhost:8000. No external dependencies or account required. Run `npm test` with Node 20+.

## Features (0.4.0)
- Presumptive 8th CPC pay, an estimate using the 7th CPC method (open cpc8.html).
- Pay fixation on promotion, comparing both FR 22(I)(a)(1) options (open pay.html).
- Pay increment lookup using a user-supplied ordered pay matrix.
- Deputation allowance estimate using user-supplied rate and ceiling.
- Grant utilisation and balance.
- Weighted bid arithmetic using configurable weights summing to 100%.

- Exact-paise grant reconciliation, comparative bid totals, invoice matching, payment schedules (open finance.html).
- Reusable JavaScript API, JSON export and 83 regression test cases.

See [API reference](docs/API.md), [methodology](docs/METHODOLOGY.md), [adoption and validation](docs/ADOPTION.md), and [changelog](CHANGELOG.md).

These tools perform arithmetic, not legal determinations. Verify inputs against applicable official orders. No confidential records should be entered into public issues.

All calculations run locally. No telemetry or external dependencies. Initial implementation developed with AI assistance; maintainer review and public adoption are ongoing.

New contributors: see the [starter tasks](docs/STARTER_ISSUES.md).

MIT licence. Contributions and verified public rule references are welcome.

## Hindi Language Support

The main page (`index.html`) includes an **English** / **हिन्दी** language switcher in the header, defaulting to English (`en`) and updating the document `lang` attribute between `en` and `hi` (`finance.html`, `pay.html`, and `cpc8.html` remain English-only).

- **Full main-page translation:** Switching languages translates static page text, navigation links, footer text, all four calculator headings, input labels, placeholders (keeping ASCII numeric examples), `Calculate` buttons, calculation results, and validation messages via `i18n.mjs`.
- **State preservation:** Switching between English and Hindi preserves entered input values, keeps calculation formulas and numeric results unchanged, and updates already-displayed results or errors to the selected language.
- **Improved numeric validation:**
  - Alphabetic or non-numeric characters: `Only numbers are allowed.` (`केवल संख्याएँ अनुमत हैं।`)
  - Negative numbers: `Negative values are not allowed.` (`ऋणात्मक मान अनुमत नहीं हैं।`)
  - Empty required fields: `This field is required.` (`यह फ़ील्ड आवश्यक है।`)
  - Decimals in integer-only pay matrix fields: `Only whole numbers are allowed.` (`केवल पूर्ण संख्याएँ अनुमत हैं।`)
  - Valid numeric inputs (including decimals on allowance, budget, and weighted bid fields) continue working normally.
- **Local setup and tests:**
  - Start locally with `npm start` or `python3 -m http.server 8000` (`python -m http.server 8000` on Windows) and open http://localhost:8000.
  - Run tests with `npm test` (`node --test tests.mjs finance.test.mjs pay.test.mjs cpc8.test.mjs`, Node 20+; 90 tests passing).

See [Hindi support documentation](docs/HINDI_SUPPORT.md) for implementation details.
