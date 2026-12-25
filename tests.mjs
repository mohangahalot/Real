import {test} from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {increment,allowance,budget,weightedBid} from './calc.mjs';import {DEFAULT_LANG,translations,getTranslations,translateError} from './i18n.mjs';import {initApp,validateField} from './app.mjs';
test('increment moves to next supplied cell',()=>assert.equal(increment([44900,46200,47600],44900),46200));
test('last cell rejected',()=>assert.throws(()=>increment([1,2],2)));
test('unknown cell rejected',()=>assert.throws(()=>increment([1,2],3)));
test('unordered cells rejected',()=>assert.throws(()=>increment([2,1],1)));
test('allowance below ceiling',()=>assert.equal(allowance(50000,5,4500),2500));
test('allowance capped',()=>assert.equal(allowance(100000,10,4500),4500));
test('invalid rate rejected',()=>assert.throws(()=>allowance(100,101,500)));
test('budget balance and utilisation',()=>assert.deepEqual(budget(100,75),{balance:25,utilisation:75}));
test('zero grant',()=>assert.deepEqual(budget(0,10),{balance:-10,utilisation:null}));
test('overspend visible',()=>assert.equal(budget(100,120).balance,-20));
test('weighted cost',()=>assert.equal(weightedBid([100,200,300],[10,30,60]),250));
test('invalid weights rejected',()=>assert.throws(()=>weightedBid([100,200],[20,20])));
test('negative expenditure rejected',()=>assert.throws(()=>budget(100,-1)));
test('blank values rejected',()=>assert.throws(()=>allowance('',5,100)));
test('whitespace rejected',()=>assert.throws(()=>allowance('  ',5,100)));
test('boolean rejected',()=>assert.throws(()=>budget(true,1)));

function createMockDocument(htmlText) {
  const makeEl = (tag) => {
    const attrs = new Map();
    const listeners = new Map();
    const el = {
      tagName: tag.toUpperCase(),
      children: [],
      textContent: '',
      value: '',
      placeholder: '',
      required: false,
      type: '',
      append(...nodes) { this.children.push(...nodes); },
      setAttribute(k, v) { attrs.set(k, String(v)); },
      getAttribute(k) { return attrs.has(k) ? attrs.get(k) : null; },
      addEventListener(type, fn) {
        if (!listeners.has(type)) listeners.set(type, []);
        listeners.get(type).push(fn);
      },
      dispatch(type) {
        for (const fn of listeners.get(type) || []) {
          fn({ preventDefault() {} });
        }
      },
      querySelectorAll(selector) {
        const results = [];
        const walk = (node) => {
          for (const child of node.children) {
            if (matches(child, selector)) results.push(child);
            walk(child);
          }
        };
        walk(this);
        return results;
      }
    };
    return el;
  };

  const matches = (el, selector) => {
    if (selector === '[data-i18n]') return el.getAttribute('data-i18n') !== null;
    if (selector === '[data-i18n-aria-label]') return el.getAttribute('data-i18n-aria-label') !== null;
    if (selector === '[data-lang]') return el.getAttribute('data-lang') !== null;
    if (selector === '#tools') return el.getAttribute('id') === 'tools';
    return el.tagName.toLowerCase() === selector.toLowerCase();
  };

  const root = makeEl('html');
  root.lang = 'en';
  const tools = makeEl('main');
  tools.setAttribute('id', 'tools');
  root.append(tools);

  for (const m of htmlText.matchAll(/data-i18n="([^"]+)"/g)) {
    const el = makeEl('span');
    el.setAttribute('data-i18n', m[1]);
    root.append(el);
  }
  for (const m of htmlText.matchAll(/data-i18n-aria-label="([^"]+)"/g)) {
    const el = makeEl('div');
    el.setAttribute('data-i18n-aria-label', m[1]);
    root.append(el);
  }
  for (const m of htmlText.matchAll(/data-lang="([^"]+)"/g)) {
    const btn = makeEl('button');
    btn.setAttribute('data-lang', m[1]);
    btn.setAttribute('aria-pressed', m[1] === 'en' ? 'true' : 'false');
    root.append(btn);
  }

  return {
    documentElement: root,
    title: 'OpenGov India',
    createElement: makeEl,
    querySelector(sel) { return sel === '#tools' ? tools : null; },
    querySelectorAll(sel) { return root.querySelectorAll(sel); }
  };
}

test('default language is English and unsupported languages fall back to English', () => {
  assert.equal(DEFAULT_LANG, 'en');
  assert.equal(getTranslations('fr'), translations.en);
});

test('English and Hindi translation dictionaries have full structural parity', () => {
  const enKeys = Object.keys(translations.en.static).sort();
  const hiKeys = Object.keys(translations.hi.static).sort();
  assert.deepEqual(hiKeys, enKeys);
  for (const key of hiKeys) {
    assert.ok(translations.hi.static[key].trim().length > 0, `Missing Hindi static text for ${key}`);
  }

  const enTools = Object.keys(translations.en.tools).sort();
  const hiTools = Object.keys(translations.hi.tools).sort();
  assert.deepEqual(hiTools, enTools);
  for (const toolKey of enTools) {
    const enTool = translations.en.tools[toolKey];
    const hiTool = translations.hi.tools[toolKey];
    assert.ok(hiTool.name.trim().length > 0);
    assert.notEqual(hiTool.name, enTool.name);
    assert.equal(hiTool.fields.length, enTool.fields.length);
    hiTool.fields.forEach((field, idx) => {
      assert.ok(field.label.trim().length > 0);
      assert.ok(field.placeholder.trim().length > 0);
      assert.notEqual(field.label, enTool.fields[idx].label);
    });
  }

  assert.deepEqual(Object.keys(translations.hi.errors.exact).sort(), Object.keys(translations.en.errors.exact).sort());
  assert.deepEqual(Object.keys(translations.hi.errors.fields).sort(), Object.keys(translations.en.errors.fields).sort());
  assert.notEqual(translations.hi.calculate, translations.en.calculate);
  assert.notEqual(translations.hi.pageTitle, translations.en.pageTitle);
});

test('index.html has language switch and matching i18n keys', () => {
  const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
  assert.match(html, /<html lang="en">/);
  assert.match(html, /data-lang="en"/);
  assert.match(html, /data-lang="hi"/);

  const htmlKeys = [...html.matchAll(/data-i18n="([^"]+)"/g)].map(m => m[1]).sort();
  assert.deepEqual(htmlKeys, Object.keys(translations.en.static).sort());
  assert.deepEqual(htmlKeys, Object.keys(translations.hi.static).sort());

  const ariaKeys = [...html.matchAll(/data-i18n-aria-label="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(ariaKeys, ['langLabel']);
  assert.ok(translations.en.langLabel && translations.hi.langLabel);
});

test('all calc.mjs validation errors translate to Hindi', () => {
  const errorCalls = [
    () => increment(['bad'], '1'),
    () => increment(['1', '2'], 'bad'),
    () => increment(['-1', '2'], '1'),
    () => increment([''], '1'),
    () => allowance('100', '1000000000001', '500'),
    () => allowance('1000000000001', '5', '500'),
    () => allowance('100', '5', '1000000000001'),
    () => budget('1000000000001', '10'),
    () => budget('10', '1000000000001'),
    () => weightedBid(['100'], ['1000000000001']),
    () => weightedBid(['1000000000001'], ['100']),
    () => increment([2, 1], 1),
    () => increment([1, 2], 2),
    () => allowance(100, 101, 500),
    () => weightedBid([100, 200], [100]),
    () => weightedBid([100, 200], [40, 40])
  ];

  for (const fn of errorCalls) {
    let caught = null;
    try {
      fn();
    } catch (err) {
      caught = err;
    }
    assert.ok(caught, 'Expected calc.mjs function to throw');
    assert.equal(translateError(caught.message, 'en'), caught.message);
    const hiMsg = translateError(caught.message, 'hi');
    assert.notEqual(hiMsg, caught.message);
    assert.match(hiMsg, /[\u0900-\u097F]/);
  }
});

test('UI switches between English and Hindi, preserves inputs, and keeps calculations invariant', () => {
  const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
  const doc = createMockDocument(html);
  const app = initApp(doc);

  assert.equal(app.getLanguage(), 'en');
  assert.equal(doc.documentElement.lang, 'en');
  assert.equal(doc.title, 'OpenGov India');

  const toolsEl = doc.querySelector('#tools');
  assert.equal(toolsEl.children.length, 4);

  const enBtn = doc.querySelectorAll('[data-lang]').find(b => b.getAttribute('data-lang') === 'en');
  const hiBtn = doc.querySelectorAll('[data-lang]').find(b => b.getAttribute('data-lang') === 'hi');
  assert.equal(enBtn.getAttribute('aria-pressed'), 'true');
  assert.equal(hiBtn.getAttribute('aria-pressed'), 'false');

  // Populate inputs across calculators and submit in English
  const forms = toolsEl.querySelectorAll('form');
  const [incInputs, allowInputs, budgetInputs, bidInputs] = forms.map(f => f.querySelectorAll('input'));
  const [incOut, allowOut, budgetOut, bidOut] = forms.map(f => f.querySelectorAll('output')[0]);

  incInputs[0].value = '44900,46200,47600';
  incInputs[1].value = '44900';
  forms[0].dispatch('submit');
  assert.equal(incOut.textContent, 'Next basic pay: ₹46,200');
  assert.equal(incOut.getAttribute('aria-live'), 'polite');

  allowInputs[0].value = '50000';
  allowInputs[1].value = '5';
  allowInputs[2].value = '4500';
  forms[1].dispatch('submit');
  assert.equal(allowOut.textContent, 'Estimated allowance: ₹2,500');

  budgetInputs[0].value = '0';
  budgetInputs[1].value = '100';
  forms[2].dispatch('submit');
  assert.equal(budgetOut.textContent, 'Balance: ₹-100\nUtilisation: Undefined (zero grant)');

  // Trigger an error on weighted bid
  bidInputs[0].value = '100,200';
  bidInputs[1].value = '20,20';
  forms[3].dispatch('submit');
  assert.equal(bidOut.textContent, 'Weights must total 100');

  // Switch to Hindi
  hiBtn.dispatch('click');
  assert.equal(app.getLanguage(), 'hi');
  assert.equal(doc.documentElement.lang, 'hi');
  assert.equal(doc.title, translations.hi.pageTitle);
  assert.equal(enBtn.getAttribute('aria-pressed'), 'false');
  assert.equal(hiBtn.getAttribute('aria-pressed'), 'true');

  // Static elements translated
  for (const el of doc.querySelectorAll('[data-i18n]')) {
    const key = el.getAttribute('data-i18n');
    assert.equal(el.textContent, translations.hi.static[key]);
  }
  const langGroup = doc.querySelectorAll('[data-i18n-aria-label]')[0];
  assert.equal(langGroup.getAttribute('aria-label'), translations.hi.langLabel);

  // Headings, labels, placeholders, and calculate buttons translated
  const headings = toolsEl.querySelectorAll('h2');
  assert.deepEqual(headings.map(h => h.textContent), [
    translations.hi.tools.increment.name,
    translations.hi.tools.allowance.name,
    translations.hi.tools.budget.name,
    translations.hi.tools.weightedBid.name
  ]);
  for (const btn of toolsEl.querySelectorAll('button')) {
    assert.equal(btn.textContent, translations.hi.calculate);
  }
  const incLabels = forms[0].querySelectorAll('span');
  assert.equal(incLabels[0].textContent, translations.hi.tools.increment.fields[0].label);
  assert.equal(incLabels[1].textContent, translations.hi.tools.increment.fields[1].label);

  // Input values preserved and existing outputs/errors translated without altering numbers
  assert.equal(incInputs[0].value, '44900,46200,47600');
  assert.equal(incInputs[1].value, '44900');
  assert.equal(incOut.textContent, 'अगला मूल वेतन: ₹46,200');
  assert.equal(allowOut.textContent, 'अनुमानित भत्ता: ₹2,500');
  assert.equal(budgetOut.textContent, 'शेष राशि: ₹-100\nउपयोग: अपरिभाषित (शून्य अनुदान)');
  assert.equal(bidOut.textContent, 'भारों का कुल योग 100 होना चाहिए');

  // Submit weighted bid with valid inputs in Hindi
  bidInputs[0].value = '100,200,300';
  bidInputs[1].value = '10,30,60';
  forms[3].dispatch('submit');
  assert.equal(bidOut.textContent, 'भारित लागत: ₹250');

  // Switch back to English
  enBtn.dispatch('click');
  assert.equal(app.getLanguage(), 'en');
  assert.equal(doc.documentElement.lang, 'en');
  assert.equal(doc.title, 'OpenGov India');
  assert.equal(enBtn.getAttribute('aria-pressed'), 'true');
  assert.equal(hiBtn.getAttribute('aria-pressed'), 'false');
  assert.equal(incInputs[0].value, '44900,46200,47600');
  assert.equal(incOut.textContent, 'Next basic pay: ₹46,200');
  assert.equal(bidOut.textContent, 'Weighted cost: ₹250');
});

test('validateField distinguishes empty, non-numeric, negative, and integer-only errors', () => {
  assert.throws(() => validateField('', { name: 'Grant' }), { message: 'This field is required.' });
  assert.throws(() => validateField('   ', { name: 'Grant' }), { message: 'This field is required.' });
  assert.throws(() => validateField('abc', { name: 'Grant' }), { message: 'Only numbers are allowed.' });
  assert.throws(() => validateField('12abc', { name: 'Grant' }), { message: 'Only numbers are allowed.' });
  assert.throws(() => validateField('-abc', { name: 'Grant' }), { message: 'Only numbers are allowed.' });
  assert.throws(() => validateField('44900, abc', { name: 'Pay cell', isList: true }), { message: 'Only numbers are allowed.' });
  assert.throws(() => validateField('44900,', { name: 'Pay cell', isList: true }), { message: 'Only numbers are allowed.' });
  assert.throws(() => validateField('-100', { name: 'Grant' }), { message: 'Negative values are not allowed.' });
  assert.throws(() => validateField('-5.5', { name: 'Rate' }), { message: 'Negative values are not allowed.' });
  assert.throws(() => validateField('44900, -46200', { name: 'Pay cell', isList: true }), { message: 'Negative values are not allowed.' });
  assert.throws(() => validateField('44900.5', { name: 'Current pay', integerOnly: true }), { message: 'Only whole numbers are allowed.' });
  assert.throws(() => validateField('44900, 46200.5', { name: 'Pay cell', isList: true, integerOnly: true }), { message: 'Only whole numbers are allowed.' });
  assert.doesNotThrow(() => validateField('5.5', { name: 'Rate' }));
  assert.doesNotThrow(() => validateField('44900, 46200', { name: 'Pay cell', isList: true, integerOnly: true }));
});

test('UI shows accurate validation error messages in English and Hindi for every failure type', () => {
  const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
  const doc = createMockDocument(html);
  const app = initApp(doc);
  const forms = doc.querySelector('#tools').querySelectorAll('form');
  const [incInputs, allowInputs, budgetInputs, bidInputs] = forms.map(f => f.querySelectorAll('input'));
  const [incOut, allowOut, budgetOut, bidOut] = forms.map(f => f.querySelectorAll('output')[0]);

  for (const form of forms) {
    assert.equal(form.noValidate, true);
  }

  // 1. Letters / non-numeric input (must NOT show negative-value message)
  allowInputs[0].value = 'abc';
  allowInputs[1].value = '5';
  allowInputs[2].value = '4500';
  forms[1].dispatch('submit');
  assert.equal(allowOut.textContent, 'Only numbers are allowed.');

  // 2. Negative input
  budgetInputs[0].value = '1000';
  budgetInputs[1].value = '-250';
  forms[2].dispatch('submit');
  assert.equal(budgetOut.textContent, 'Negative values are not allowed.');

  // 3. Empty required field
  bidInputs[0].value = '';
  bidInputs[1].value = '100';
  forms[3].dispatch('submit');
  assert.equal(bidOut.textContent, 'This field is required.');

  // 4. Decimals on integer-only pay matrix field
  incInputs[0].value = '44900, 46200.5';
  incInputs[1].value = '44900';
  forms[0].dispatch('submit');
  assert.equal(incOut.textContent, 'Only whole numbers are allowed.');

  // Switch to Hindi and verify all 4 displayed validation errors translate accurately
  app.applyLanguage('hi');
  assert.equal(allowOut.textContent, 'केवल संख्याएँ अनुमत हैं।');
  assert.equal(budgetOut.textContent, 'ऋणात्मक मान अनुमत नहीं हैं।');
  assert.equal(bidOut.textContent, 'यह फ़ील्ड आवश्यक है।');
  assert.equal(incOut.textContent, 'केवल पूर्ण संख्याएँ अनुमत हैं।');

  // Re-submit each validation error directly in Hindi
  incInputs[0].value = '44900, 46200';
  incInputs[1].value = '44900.25';
  forms[0].dispatch('submit');
  assert.equal(incOut.textContent, 'केवल पूर्ण संख्याएँ अनुमत हैं।');

  allowInputs[0].value = '50000';
  allowInputs[1].value = '5.5';
  allowInputs[2].value = '4500';
  forms[1].dispatch('submit');
  assert.equal(allowOut.textContent, 'अनुमानित भत्ता: ₹2,750');

  budgetInputs[0].value = '1000.50';
  budgetInputs[1].value = '250.25';
  forms[2].dispatch('submit');
  assert.equal(budgetOut.textContent, 'शेष राशि: ₹750.25\nउपयोग: 25.01%');

  bidInputs[0].value = '100xyz';
  bidInputs[1].value = '100';
  forms[3].dispatch('submit');
  assert.equal(bidOut.textContent, 'केवल संख्याएँ अनुमत हैं।');

  // Switch back to English and confirm English error and decimal results restore
  app.applyLanguage('en');
  assert.equal(incOut.textContent, 'Only whole numbers are allowed.');
  assert.equal(allowOut.textContent, 'Estimated allowance: ₹2,750');
  assert.equal(budgetOut.textContent, 'Balance: ₹750.25\nUtilisation: 25.01%');
  assert.equal(bidOut.textContent, 'Only numbers are allowed.');
});

