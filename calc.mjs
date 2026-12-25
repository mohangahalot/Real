const NUMBER_RE = /^-?(\d+(\.\d+)?|\.\d+)$/;
const number = (v, name) => {
  if (v === null || typeof v === 'boolean' || (typeof v !== 'number' && typeof v !== 'string')) throw Error('Only numbers are allowed.');
  if (typeof v === 'string') {
    const s = v.trim();
    if (s === '') throw Error('This field is required.');
    if (!NUMBER_RE.test(s)) throw Error('Only numbers are allowed.');
    if (s.startsWith('-')) throw Error('Negative values are not allowed.');
  }
  const n = Number(v);
  if (!Number.isFinite(n)) throw Error('Only numbers are allowed.');
  if (n < 0) throw Error('Negative values are not allowed.');
  if (n > 1e12) throw Error(name + ' must be a non-negative number up to 1 trillion');
  return n;
};
export function increment(cells, current) { const a=cells.map(v=>number(v,'Pay cell')); if(a.some((v,i)=>i&&v<=a[i-1])) throw Error('Pay cells must be strictly increasing'); const i=a.indexOf(number(current,'Current pay')); if(i<0||i===a.length-1) throw Error('No next cell in supplied matrix'); return a[i+1]; }
export function allowance(pay,rate,cap) { const r=number(rate,'Rate'); if(r>100) throw Error('Rate cannot exceed 100%'); return Math.min(number(pay,'Pay')*r/100,number(cap,'Ceiling')); }
export function budget(grant,spent) { const g=number(grant,'Grant'), s=number(spent,'Expenditure'); return {balance:g-s,utilisation:g===0?null:s/g*100}; }
export function weightedBid(prices,weights) { if(!prices.length||prices.length!==weights.length) throw Error('Supply equal non-empty lists'); const w=weights.map(v=>number(v,'Weight')); if(Math.abs(w.reduce((a,b)=>a+b,0)-100)>1e-8) throw Error('Weights must total 100'); return prices.reduce((sum,v,i)=>sum+number(v,'Price')*w[i]/100,0); }
