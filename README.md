# OpenGov India

An independent, MIT-licensed toolkit for transparent public-administration arithmetic. Not affiliated with any government body.

## Quick start
Run `python3 -m http.server 8000` in this directory and open http://localhost:8000. No external dependencies or account required. Run `npm test` with Node 20+.

## Features (0.2.0)
- Pay increment lookup using a user-supplied ordered pay matrix.
- Deputation allowance estimate using user-supplied rate and ceiling.
- Grant utilisation and balance.
- Weighted bid arithmetic using configurable weights summing to 100%.

- Exact-paise grant reconciliation, comparative bid totals, invoice matching, payment schedules (open finance.html).
- Reusable JavaScript API, JSON export and 32 regression test cases.

See [API reference](docs/API.md), [methodology](docs/METHODOLOGY.md), [adoption and validation](docs/ADOPTION.md), and [changelog](CHANGELOG.md).

These tools perform arithmetic, not legal determinations. Verify inputs against applicable official orders. No confidential records should be entered into public issues.

All calculations run locally. No telemetry or external dependencies. Initial implementation developed with AI assistance; maintainer review and public adoption are ongoing.

MIT licence. Contributions and verified public rule references are welcome.
