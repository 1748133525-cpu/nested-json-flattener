import { readFileSync } from 'node:fs';
const input = readFileSync(0, 'utf8').trim();
const rows = input ? JSON.parse(input) : [];
const flatRows = [];
const cols = new Set();
function flatten(obj, prefix, out) {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? prefix + '.' + k : k;
    if (v !== null && typeof v === 'object' && !Array.isArray(v)) flatten(v, key, out);
    else { out[key] = v; cols.add(key); }
  }
}
for (const r of rows) { const o = {}; flatten(r, '', o); flatRows.push(o); }
const columns = [...cols].sort();
function cell(v) {
  if (v === undefined || v === null) return '';
  let s = Array.isArray(v) ? JSON.stringify(v) : String(v);
  if (/[",\n\r]/.test(s)) s = '"' + s.replace(/"/g, '""') + '"';
  return s;
}
const lines = [columns.join(',')];
for (const o of flatRows) lines.push(columns.map(c => cell(o[c])).join(','));
process.stdout.write(lines.join('\n'));
