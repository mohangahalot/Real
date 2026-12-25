import { increment, allowance, budget, weightedBid } from './calc.mjs';
import { DEFAULT_LANG, getTranslations, normalizeLang, translateError } from './i18n.mjs';

const list = s => s.split(',').map(x => x.trim());
const fmt = n => new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 }).format(n);

const NUMBER_RE = /^-?(\d+(\.\d+)?|\.\d+)$/;

export function validateField(raw, { name, isList = false, integerOnly = false }) {
  const trimmed = String(raw ?? '').trim();
  if (trimmed === '') throw Error('This field is required.');

  const tokens = isList ? trimmed.split(',').map(x => x.trim()) : [trimmed];
  for (const token of tokens) {
    if (token === '' || !NUMBER_RE.test(token)) {
      throw Error('Only numbers are allowed.');
    }
    if (token.startsWith('-')) {
      throw Error('Negative values are not allowed.');
    }
    if (integerOnly && token.includes('.')) {
      throw Error('Only whole numbers are allowed.');
    }
    const n = Number(token);
    if (!Number.isFinite(n) || n > 1e12) {
      throw Error(`${name} must be a non-negative number up to 1 trillion`);
    }
  }
}

const toolSpecs = [
  {
    key: 'increment',
    fields: [
      { name: 'Pay cell', isList: true, integerOnly: true },
      { name: 'Current pay', integerOnly: true }
    ],
    compute: (a, b) => increment(list(a), b)
  },
  {
    key: 'allowance',
    fields: [{ name: 'Pay' }, { name: 'Rate' }, { name: 'Ceiling' }],
    compute: (a, b, c) => allowance(a, b, c)
  },
  {
    key: 'budget',
    fields: [{ name: 'Grant' }, { name: 'Expenditure' }],
    compute: (a, b) => budget(a, b)
  },
  {
    key: 'weightedBid',
    fields: [
      { name: 'Price', isList: true },
      { name: 'Weight', isList: true }
    ],
    compute: (a, b) => weightedBid(list(a), list(b))
  }
];

export function initApp(doc = globalThis.document) {
  const toolsContainer = doc?.querySelector('#tools');
  if (!toolsContainer) return null;

  let currentLang = DEFAULT_LANG;
  const entries = [];

  const renderOutput = entry => {
    if (!entry.lastState) return;
    const dict = getTranslations(currentLang);
    if (entry.lastState.type === 'result') {
      entry.output.textContent = dict.tools[entry.spec.key].formatResult(entry.lastState.value, fmt);
    } else {
      entry.output.textContent = translateError(entry.lastState.message, currentLang);
    }
  };

  for (const spec of toolSpecs) {
    const toolDict = getTranslations(DEFAULT_LANG).tools[spec.key];
    const section = doc.createElement('section');
    const heading = doc.createElement('h2');
    const form = doc.createElement('form');
    form.noValidate = true;

    const fields = toolDict.fields.map(() => {
      const label = doc.createElement('label');
      const span = doc.createElement('span');
      const input = doc.createElement('input');
      input.required = true;
      label.append(span, input);
      form.append(label);
      return { span, input };
    });

    const button = doc.createElement('button');
    button.type = 'submit';
    const output = doc.createElement('output');
    output.setAttribute('aria-live', 'polite');
    form.append(button, output);

    const entry = { spec, heading, fields, button, output, lastState: null };
    entries.push(entry);

    form.addEventListener('submit', e => {
      e.preventDefault();
      try {
        const values = fields.map((f, idx) => {
          const val = f.input.value.trim();
          validateField(val, spec.fields[idx]);
          return val;
        });
        const value = spec.compute(...values);
        entry.lastState = { type: 'result', value };
      } catch (err) {
        entry.lastState = { type: 'error', message: err.message };
      }
      renderOutput(entry);
    });

    section.append(heading, form);
    toolsContainer.append(section);
  }

  const applyLanguage = lang => {
    currentLang = normalizeLang(lang);
    const dict = getTranslations(currentLang);

    doc.documentElement.lang = currentLang;
    doc.title = dict.pageTitle;

    for (const el of doc.querySelectorAll('[data-i18n]')) {
      const key = el.getAttribute('data-i18n');
      if (Object.hasOwn(dict.static, key)) {
        el.textContent = dict.static[key];
      }
    }

    for (const el of doc.querySelectorAll('[data-i18n-aria-label]')) {
      const key = el.getAttribute('data-i18n-aria-label');
      if (Object.hasOwn(dict, key)) {
        el.setAttribute('aria-label', dict[key]);
      }
    }

    for (const btn of doc.querySelectorAll('[data-lang]')) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === currentLang));
    }

    for (const entry of entries) {
      const toolDict = dict.tools[entry.spec.key];
      entry.heading.textContent = toolDict.name;
      entry.button.textContent = dict.calculate;
      entry.fields.forEach((field, idx) => {
        field.span.textContent = toolDict.fields[idx].label;
        field.input.placeholder = toolDict.fields[idx].placeholder;
      });
      renderOutput(entry);
    }
  };

  for (const btn of doc.querySelectorAll('[data-lang]')) {
    btn.addEventListener('click', () => {
      const nextLang = btn.getAttribute('data-lang');
      if (nextLang !== currentLang) applyLanguage(nextLang);
    });
  }

  applyLanguage(DEFAULT_LANG);
  return { applyLanguage, getLanguage: () => currentLang };
}

if (typeof document !== 'undefined') {
  initApp(document);
}
