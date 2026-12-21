import { promotionPay } from './pay.mjs';
import { amount } from './amount.mjs';
const $ = id => document.getElementById(id);
const inr = n => '₹' + new Intl.NumberFormat('en-IN').format(n);
const cells = id => $(id).value.split(/[\s,]+/).filter(Boolean);

$('form').addEventListener('submit', e => {
  e.preventDefault();
  const out = $('result');
  try {
    const r = promotionPay({ lowerCells: cells('lower'), higherCells: cells('higher'), currentPay: amount($('pay').value) });
    const a = r.fromPromotion, b = r.fromNextIncrement;
    const lines = ['Option 1: from date of promotion',
      `One increment in lower level: ${inr(a.notional)}`,
      `Pay in higher level: ${inr(a.pay)}`, '', 'Option 2: from date of next increment'];
    if (b) {
      lines.push(`Promotion date to day before next increment: ${inr(b.interimPay)}`,
        `Two increments in lower level: ${inr(b.notional)}`,
        `Pay from date of next increment: ${inr(b.pay)}`);
      if (b.interimEqualCellExists) lines.push('', `Check: the higher level also has a cell equal to current pay (${inr(r.currentPay)}). This tool takes the cell above it.`);
    } else lines.push('Not calculated: the lower level has no second increment cell.');
    out.textContent = lines.join('\n');
  } catch (err) { out.textContent = err.message; }
});
