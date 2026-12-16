import { test } from 'node:test';
import assert from 'node:assert/strict';
import { amount } from './amount.mjs';

test('Indian grouping accepted', () => assert.equal(amount('28,700'), '28700'));
test('lakh grouping accepted', () => assert.equal(amount('1,35,700'), '135700'));
test('crore grouping accepted', () => assert.equal(amount('1,00,00,000'), '10000000'));
test('western grouping accepted', () => assert.equal(amount('135,700'), '135700'));
test('grouped decimal accepted', () => assert.equal(amount('28,700.50'), '28700.50'));
test('plain amount unchanged', () => assert.equal(amount('44900'), '44900'));
test('surrounding whitespace trimmed', () => assert.equal(amount(' 28,700 '), '28700'));
test('malformed grouping left for calculator to reject', () => {
  for (const bad of ['28,,700', ',700', '28,70', '1,357,00', 'abc', '']) assert.equal(amount(bad), bad);
});
