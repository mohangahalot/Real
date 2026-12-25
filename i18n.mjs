export const DEFAULT_LANG = 'en';

export const translations = {
  en: {
    langLabel: 'Language',
    pageTitle: 'OpenGov India',
    static: {
      'header.tagline': 'INDEPENDENT OPEN-SOURCE TOOLKIT · v0.4.0',
      'header.title': 'OpenGov India',
      'header.subtitle': 'Transparent administrative arithmetic, without uploading personal information.',
      'intro.disclaimer': 'Enter verified applicable values. These tools do not establish legal entitlement or replace official approval.',
      'nav.finance': 'Open finance reconciliation lab — four additional utilities',
      'nav.pay': 'Open pay fixation on promotion: compare both options',
      'nav.cpc8': 'Open presumptive 8th CPC pay: estimate only',
      'footer.note': 'All processing is local. No affiliation with any government body.',
      'footer.doe': 'Department of Expenditure',
      'footer.dopt': 'Department of Personnel and Training'
    },
    calculate: 'Calculate',
    tools: {
      increment: {
        name: 'Pay matrix increment',
        fields: [
          { label: 'Ordered pay cells (comma-separated)', placeholder: '44900,46200,47600' },
          { label: 'Current basic pay', placeholder: '44900' }
        ],
        formatResult: (value, fmt) => `Next basic pay: ₹${fmt(value)}`
      },
      allowance: {
        name: 'Deputation allowance estimate',
        fields: [
          { label: 'Basic pay (₹)', placeholder: '50000' },
          { label: 'Applicable rate (%)', placeholder: '5' },
          { label: 'Applicable ceiling (₹)', placeholder: '4500' }
        ],
        formatResult: (value, fmt) => `Estimated allowance: ₹${fmt(value)}`
      },
      budget: {
        name: 'Budget utilisation',
        fields: [
          { label: 'Grant (₹)', placeholder: '100000' },
          { label: 'Expenditure (₹)', placeholder: '75000' }
        ],
        formatResult: (result, fmt) =>
          `Balance: ₹${fmt(result.balance)}\nUtilisation: ${result.utilisation === null ? 'Undefined (zero grant)' : fmt(result.utilisation) + '%'}`
      },
      weightedBid: {
        name: 'Weighted bid cost',
        fields: [
          { label: 'Prices (comma-separated)', placeholder: '100,200,300' },
          { label: 'Weights (%)', placeholder: '10,30,60' }
        ],
        formatResult: (value, fmt) => `Weighted cost: ₹${fmt(value)}`
      }
    },
    errors: {
      exact: {
        'Only numbers are allowed.': 'Only numbers are allowed.',
        'Negative values are not allowed.': 'Negative values are not allowed.',
        'This field is required.': 'This field is required.',
        'Only whole numbers are allowed.': 'Only whole numbers are allowed.',
        'Pay cells must be strictly increasing': 'Pay cells must be strictly increasing',
        'No next cell in supplied matrix': 'No next cell in supplied matrix',
        'Rate cannot exceed 100%': 'Rate cannot exceed 100%',
        'Supply equal non-empty lists': 'Supply equal non-empty lists',
        'Weights must total 100': 'Weights must total 100'
      },
      fields: {
        'Pay cell': 'Pay cell',
        'Current pay': 'Current pay',
        'Rate': 'Rate',
        'Pay': 'Pay',
        'Ceiling': 'Ceiling',
        'Grant': 'Grant',
        'Expenditure': 'Expenditure',
        'Weight': 'Weight',
        'Price': 'Price'
      },
      rangeError: name => `${name} must be a non-negative number up to 1 trillion`
    }
  },
  hi: {
    langLabel: 'भाषा',
    pageTitle: 'ओपनगव इंडिया',
    static: {
      'header.tagline': 'स्वतंत्र ओपन-सोर्स टूलकिट · v0.4.0',
      'header.title': 'ओपनगव इंडिया',
      'header.subtitle': 'व्यक्तिगत जानकारी अपलोड किए बिना पारदर्शी प्रशासनिक गणना।',
      'intro.disclaimer': 'सत्यापित और लागू मान दर्ज करें। ये उपकरण कानूनी अधिकार स्थापित नहीं करते और न ही आधिकारिक स्वीकृति का स्थान लेते हैं।',
      'nav.finance': 'वित्त मिलान प्रयोगशाला खोलें — चार अतिरिक्त उपयोगिताएँ',
      'nav.pay': 'पदोन्नति पर वेतन निर्धारण खोलें: दोनों विकल्पों की तुलना करें',
      'nav.cpc8': 'अनुमानित 8वाँ वेतन आयोग (CPC) वेतन खोलें: केवल अनुमान',
      'footer.note': 'सभी गणनाएँ स्थानीय रूप से होती हैं। किसी भी सरकारी निकाय से कोई संबद्धता नहीं है।',
      'footer.doe': 'व्यय विभाग',
      'footer.dopt': 'कार्मिक और प्रशिक्षण विभाग'
    },
    calculate: 'गणना करें',
    tools: {
      increment: {
        name: 'वेतन मैट्रिक्स वेतन वृद्धि',
        fields: [
          { label: 'क्रमबद्ध वेतन सेल (अल्पविराम से अलग)', placeholder: '44900,46200,47600' },
          { label: 'वर्तमान मूल वेतन', placeholder: '44900' }
        ],
        formatResult: (value, fmt) => `अगला मूल वेतन: ₹${fmt(value)}`
      },
      allowance: {
        name: 'प्रतिनियुक्ति भत्ता अनुमान',
        fields: [
          { label: 'मूल वेतन (₹)', placeholder: '50000' },
          { label: 'लागू दर (%)', placeholder: '5' },
          { label: 'लागू अधिकतम सीमा (₹)', placeholder: '4500' }
        ],
        formatResult: (value, fmt) => `अनुमानित भत्ता: ₹${fmt(value)}`
      },
      budget: {
        name: 'बजट उपयोग',
        fields: [
          { label: 'अनुदान (₹)', placeholder: '100000' },
          { label: 'व्यय (₹)', placeholder: '75000' }
        ],
        formatResult: (result, fmt) =>
          `शेष राशि: ₹${fmt(result.balance)}\nउपयोग: ${result.utilisation === null ? 'अपरिभाषित (शून्य अनुदान)' : fmt(result.utilisation) + '%'}`
      },
      weightedBid: {
        name: 'भारित बोली लागत',
        fields: [
          { label: 'मूल्य (अल्पविराम से अलग)', placeholder: '100,200,300' },
          { label: 'भार (%)', placeholder: '10,30,60' }
        ],
        formatResult: (value, fmt) => `भारित लागत: ₹${fmt(value)}`
      }
    },
    errors: {
      exact: {
        'Only numbers are allowed.': 'केवल संख्याएँ अनुमत हैं।',
        'Negative values are not allowed.': 'ऋणात्मक मान अनुमत नहीं हैं।',
        'This field is required.': 'यह फ़ील्ड आवश्यक है।',
        'Only whole numbers are allowed.': 'केवल पूर्ण संख्याएँ अनुमत हैं।',
        'Pay cells must be strictly increasing': 'वेतन सेल क्रमिक रूप से बढ़ते क्रम में होने चाहिए',
        'No next cell in supplied matrix': 'दिए गए मैट्रिक्स में कोई अगला सेल उपलब्ध नहीं है',
        'Rate cannot exceed 100%': 'दर 100% से अधिक नहीं हो सकती',
        'Supply equal non-empty lists': 'समान लंबाई की गैर-रिक्त सूचियाँ दर्ज करें',
        'Weights must total 100': 'भारों का कुल योग 100 होना चाहिए'
      },
      fields: {
        'Pay cell': 'वेतन सेल',
        'Current pay': 'वर्तमान वेतन',
        'Rate': 'दर',
        'Pay': 'वेतन',
        'Ceiling': 'अधिकतम सीमा',
        'Grant': 'अनुदान',
        'Expenditure': 'व्यय',
        'Weight': 'भार',
        'Price': 'मूल्य'
      },
      rangeError: name => `${name} का मान 1 ट्रिलियन तक की गैर-ऋणात्मक संख्या होना चाहिए`
    }
  }
};

export function normalizeLang(lang) {
  return Object.hasOwn(translations, lang) ? lang : DEFAULT_LANG;
}

export function getTranslations(lang) {
  return translations[normalizeLang(lang)];
}

const RANGE_ERROR_RE = /^(.+) must be a non-negative number up to 1 trillion$/;

export function translateError(message, lang) {
  const activeLang = normalizeLang(lang);
  const dict = getTranslations(activeLang);
  if (activeLang === DEFAULT_LANG || !message) return message;
  if (Object.hasOwn(dict.errors.exact, message)) {
    return dict.errors.exact[message];
  }
  const match = RANGE_ERROR_RE.exec(message);
  if (match) {
    const fieldName = dict.errors.fields[match[1]] || match[1];
    return dict.errors.rangeError(fieldName);
  }
  return message;
}
