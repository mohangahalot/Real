# Calculation methodology

- Increment: find the exact current pay in a strictly increasing supplied pay matrix, then return the next cell. Reject missing and final cells.
- Allowance: minimum of basic pay multiplied by the supplied percentage and the supplied ceiling.
- Budget: grant minus expenditure; utilisation is expenditure divided by grant times 100 (undefined when grant is zero).
- Weighted bid: sum of each price times its percentage weight divided by 100; weights must sum to 100.

Illustrative inputs are not statutory defaults. Monetary outputs are displayed to two decimal places; verify official rounding conventions and applicable rules separately. See https://doe.gov.in/ and https://dopt.gov.in/ for official source material. These are arithmetic utilities, not verified implementations of particular orders.
