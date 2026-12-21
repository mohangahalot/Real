// Normalise a single-amount field that may use comma grouping, e.g. a
// copied Indian-format figure such as 28,700 or 1,35,700 (western grouping
// such as 135,700 is accepted too). Anything else is returned unchanged so
// the calculators keep rejecting it with their existing error messages.
// Comma-separated list fields do not use this helper; they split on commas.
const grouped = /^(?:\d{1,3}(?:,\d{3})+|\d{1,2}(?:,\d{2})*,\d{3})(?:\.\d+)?$/;
export const amount = value => {
  const text = String(value).trim();
  return grouped.test(text) ? text.replace(/,/g, '') : text;
};
