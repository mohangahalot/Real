# Reusable finance API
Import directly from finance.mjs (ES modules, Node.js 20+ or modern browsers). No dependencies. Monetary inputs accept nonnegative decimal strings with at most two fractional digits; outputs are strings calculated in integer paise. IDs are caller-provided unique identifiers; no official invoice validity check is performed.

- reconcileGrant({opening, receipts, interest, expenditure, refunds}): arrays of amounts except opening; returns available, expenditure, refunds, closing, deficit.
- compareBids([{id,items}]): equal-length price arrays; returns sorted totals and flags all ties for lowest total. Does not establish technical eligibility, tax treatment or award.
- matchInvoices(books,statement): arrays of {id,amount}; exact ID matching only, with missing/mismatched records flagged. Not a GST filing engine.
- paymentSchedule(total,paid): returns paid, outstanding, overpaid.

See finance.test.mjs for examples. Only use synthetic or properly authorised data. No official rates are embedded.
