'use strict';

const CURRENT_YEAR = new Date().getFullYear();
const MAX_ITEMS = 500;
const MAX_INPUT_LENGTH = 30000;

// State codes are based on MCA/MoSPI published state abbreviations. Legacy
// aliases are retained because older CINs may carry older jurisdiction codes.
const STATES = {
  AN:'Andaman and Nicobar Islands', AP:'Andhra Pradesh', AR:'Arunachal Pradesh', AS:'Assam',
  BR:'Bihar', CH:'Chandigarh', CG:'Chhattisgarh', CT:'Chhattisgarh', DD:'Daman and Diu',
  DH:'Dadra and Nagar Haveli', DN:'Dadra and Nagar Haveli', DL:'Delhi', GA:'Goa', GJ:'Gujarat',
  HR:'Haryana', HP:'Himachal Pradesh', JK:'Jammu and Kashmir', JH:'Jharkhand', KA:'Karnataka',
  KL:'Kerala', LD:'Lakshadweep', MP:'Madhya Pradesh', MH:'Maharashtra', MN:'Manipur',
  ML:'Meghalaya', MZ:'Mizoram', NL:'Nagaland', OD:'Odisha', OR:'Odisha', PB:'Punjab',
  PY:'Puducherry', RJ:'Rajasthan', SK:'Sikkim', TN:'Tamil Nadu', TS:'Telangana', TG:'Telangana',
  TR:'Tripura', UK:'Uttarakhand', UT:'Uttarakhand', UP:'Uttar Pradesh', WB:'West Bengal'
};

const COMPANY_TYPES = {
  PLC: 'Public limited company',
  PTC: 'Private limited company',
  OPC: 'One Person Company',
  GOI: 'Union Government company',
  SGC: 'State Government company',
  FLC: 'Foreign public limited company incorporated in India',
  FTC: 'Foreign private limited company incorporated in India',
  ULL: 'Unlimited liability public company',
  ULT: 'Unlimited liability private company',
  GAP: 'Guarantee and association company (public)',
  GAT: 'Guarantee and association company (private)',
  NPL: 'Section 8 / not-for-profit company'
};

const input = document.getElementById('identifierInput');
const lineCount = document.getElementById('lineCount');
const inputMessage = document.getElementById('inputMessage');
const resultsSection = document.getElementById('resultsSection');
const resultsList = document.getElementById('resultsList');
const summaryCards = document.getElementById('summaryCards');
let latestResults = [];

function splitIdentifiers(raw) {
  return raw.split(/\r?\n/).map((value, index) => ({ raw: value.trim(), line: index + 1 }))
    .filter(item => item.raw.length > 0);
}

function validateCIN(value) {
  const errors = [];
  if (value.length !== 21) errors.push(`CIN must contain exactly 21 characters; found ${value.length}.`);
  if (!/^[LU]/.test(value)) errors.push('The first character must be L (listed) or U (unlisted).');
  if (value.length >= 6 && !/^\d{5}$/.test(value.slice(1, 6))) errors.push('Characters 2–6 must be a five-digit industry code.');
  if (value.length >= 8 && !/^[A-Z]{2}$/.test(value.slice(6, 8))) errors.push('Characters 7–8 must be a two-letter state code.');
  if (value.length >= 8 && /^[A-Z]{2}$/.test(value.slice(6, 8)) && !STATES[value.slice(6, 8)]) errors.push(`Unknown state code “${value.slice(6, 8)}”.`);
  if (value.length >= 12 && !/^\d{4}$/.test(value.slice(8, 12))) errors.push('Characters 9–12 must be a four-digit incorporation year.');
  if (value.length >= 12 && /^\d{4}$/.test(value.slice(8, 12))) {
    const year = Number(value.slice(8, 12));
    if (year < 1857 || year > CURRENT_YEAR) errors.push(`Incorporation year must be between 1857 and ${CURRENT_YEAR}.`);
  }
  if (value.length >= 15 && !/^[A-Z]{3}$/.test(value.slice(12, 15))) errors.push('Characters 13–15 must be a three-letter company type code.');
  if (value.length >= 15 && /^[A-Z]{3}$/.test(value.slice(12, 15)) && !COMPANY_TYPES[value.slice(12, 15)]) errors.push(`Unrecognised company type code “${value.slice(12, 15)}”.`);
  if (value.length >= 21 && !/^\d{6}$/.test(value.slice(15, 21))) errors.push('Characters 16–21 must be a six-digit ROC registration number.');
  if (value.length === 21 && /^\d{6}$/.test(value.slice(15, 21)) && value.slice(15, 21) === '000000') errors.push('ROC registration number cannot be 000000.');

  if (errors.length) return { valid: false, kind: 'CIN', errors };
  const typeCode = value.slice(12, 15);
  return {
    valid: true, kind: 'CIN', normalized: value,
    details: {
      'Identifier type': 'Company (CIN)',
      'Listing status': value[0] === 'L' ? 'Listed' : 'Unlisted',
      'Industry code': value.slice(1, 6),
      'State': STATES[value.slice(6, 8)],
      'State code': value.slice(6, 8),
      'Year of incorporation': value.slice(8, 12),
      'Company type': COMPANY_TYPES[typeCode],
      'Type code': typeCode,
      'ROC registration no.': value.slice(15, 21)
    },
    segments: [
      ['Listing', value[0]], ['Industry', value.slice(1, 6)], ['State', value.slice(6, 8)],
      ['Year', value.slice(8, 12)], ['Company type', typeCode], ['ROC no.', value.slice(15, 21)]
    ]
  };
}

function validateLLPIN(value) {
  // Accept both the displayed AAA-1234 form and the compact AAA1234 form.
  if (!/^[A-Z]{3}-?\d{4}$/.test(value)) {
    const errors = [];
    if (value.length !== 7 && value.length !== 8) errors.push(`LLPIN must be 7 characters without a hyphen or 8 characters with a hyphen; found ${value.length}.`);
    else if (!/^[A-Z]{3}-?\d{4}$/.test(value)) errors.push('LLPIN must contain three letters followed by an optional hyphen and four digits (for example, AAA-1234).');
    return { valid: false, kind: 'LLPIN', errors: errors.length ? errors : ['Invalid LLPIN format. Expected AAA-1234.'] };
  }
  const normalized = value.length === 7 ? `${value.slice(0, 3)}-${value.slice(3)}` : value;
  return {
    valid: true, kind: 'LLPIN', normalized,
    details: { 'Identifier type': 'Limited Liability Partnership (LLP)', 'LLPIN series': value.slice(0, 3), 'Serial number': value.slice(-4), 'Encoded company details': 'Not encoded in an LLPIN' },
    segments: [['Letter series', value.slice(0, 3)], ['Serial number', value.slice(-4)]]
  };
}

function validateIdentifier(raw) {
  const value = raw.toUpperCase();
  if (/^[LU]/.test(value) || value.length === 21) return validateCIN(value);
  if (/^[A-Z]{3}-?\d{4}$/.test(value) || value.length === 7 || value.length === 8) return validateLLPIN(value);
  return { valid: false, kind: 'Unknown', errors: ['Could not identify this as a CIN or LLPIN. Expected a 21-character CIN or an LLPIN in AAA-1234 format.'] };
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}

function renderResults(items) {
  const valid = items.filter(item => item.result.valid).length;
  const invalid = items.length - valid;
  const companies = items.filter(item => item.result.valid && item.result.kind === 'CIN').length;
  summaryCards.innerHTML = `
    <div class="summary-card total"><span>Total checked</span><strong>${items.length}</strong></div>
    <div class="summary-card good"><span>Format valid</span><strong>${valid}</strong></div>
    <div class="summary-card bad"><span>Needs attention</span><strong>${invalid}</strong></div>`;
  document.getElementById('resultsSubtitle').textContent = `${companies} CIN${companies === 1 ? '' : 's'} · ${valid - companies} LLPIN${valid - companies === 1 ? '' : 's'} · ${invalid} invalid`;
  resultsList.innerHTML = items.map(({ raw, line, result }) => {
    const title = escapeHTML(raw);
    const kind = result.kind === 'Unknown' ? 'Unrecognised identifier' : result.kind;
    const status = result.valid ? '<span class="status valid">✓ Format valid</span>' : '<span class="status invalid">✕ Invalid format</span>';
    let body = '';
    if (result.valid) {
      const detailHTML = Object.entries(result.details).map(([key, val]) => `<div class="detail"><span>${escapeHTML(key)}</span><strong>${escapeHTML(val)}</strong></div>`).join('');
      const segments = result.segments.map(([label, value]) => `<span class="segment-pill">${escapeHTML(label)}: ${escapeHTML(value)}</span>`).join('');
      const note = result.kind === 'LLPIN' ? '<div class="notice">An LLPIN is a serial identifier. Listing status, state, incorporation year and LLP type cannot be decoded from its characters.</div>' : '<div class="notice">This confirms the identifier structure only. It does not confirm the company\'s existence, current status, or live listing status in MCA/exchange records.</div>';
      body = `<div class="detail-grid">${detailHTML}</div><div class="segments">${segments}</div>${note}`;
    } else {
      body = `<ul class="error-list">${result.errors.map(error => `<li>${escapeHTML(error)}</li>`).join('')}</ul>`;
    }
    return `<article class="result-card"><div class="result-top"><div><div class="result-id">${title}</div><div class="result-kind">Line ${line} · ${kind}</div></div>${status}</div><div class="result-body">${body}</div></article>`;
  }).join('');
  resultsSection.hidden = false;
}

function runCheck() {
  inputMessage.textContent = '';
  const raw = input.value;
  if (!raw.trim()) { inputMessage.textContent = 'Enter at least one CIN or LLPIN to get started.'; input.focus(); return; }
  if (raw.length > MAX_INPUT_LENGTH) { inputMessage.textContent = 'Input is too long. Please keep the total under 30,000 characters.'; return; }
  const rows = splitIdentifiers(raw);
  if (rows.length > MAX_ITEMS) { inputMessage.textContent = `Please check no more than ${MAX_ITEMS} identifiers at a time. You entered ${rows.length}.`; return; }
  latestResults = rows.map(item => ({ ...item, result: validateIdentifier(item.raw) }));
  renderResults(latestResults);
  resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function downloadCSV() {
  if (!latestResults.length) return;
  const columns = ['Input', 'Line', 'Valid format', 'Identifier kind', 'Error details', 'Listing status', 'Industry code', 'State', 'Year of incorporation', 'Company type', 'ROC registration number', 'LLPIN series', 'LLPIN serial number'];
  const quote = value => `"${String(value ?? '').replace(/"/g, '""')}"`;
  const rows = latestResults.map(({raw, line, result}) => {
    const d = result.details || {};
    return [raw, line, result.valid ? 'Yes' : 'No', result.kind, (result.errors || []).join('; '), d['Listing status'], d['Industry code'], d['State'], d['Year of incorporation'], d['Company type'], d['ROC registration no.'], d['LLPIN series'], d['Serial number']];
  });
  const csv = [columns, ...rows].map(row => row.map(quote).join(',')).join('\r\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a'); link.href = url; link.download = 'filesure-cin-check-results.csv'; link.click(); URL.revokeObjectURL(url);
}

input.addEventListener('input', () => {
  const count = splitIdentifiers(input.value).length;
  lineCount.textContent = `${count} identifier${count === 1 ? '' : 's'}`;
  inputMessage.textContent = '';
});
document.getElementById('checkBtn').addEventListener('click', runCheck);
document.getElementById('clearBtn').addEventListener('click', () => {
  input.value = ''; lineCount.textContent = '0 identifiers'; inputMessage.textContent = '';
  resultsSection.hidden = true; latestResults = []; input.focus();
});
document.getElementById('sampleBtn').addEventListener('click', () => {
  input.value = 'L17110MH1973PLC019786\nAAA-1234\nU72900KA2020PTC134567\nX12345MH2020PTC123456\nU1234MH2020PTC123456';
  input.dispatchEvent(new Event('input')); runCheck();
});
document.getElementById('downloadBtn').addEventListener('click', downloadCSV);
