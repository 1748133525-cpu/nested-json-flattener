import { readFileSync } from 'node:fs';
const path = process.argv[2];
const data = JSON.parse(readFileSync(path, 'utf8'));
const rows = Array.isArray(data) ? data : [data];
const keys = [];
const seen = new Set();
function flat(v, p, out) {
  if (v !== null && typeof v === 'object' && !Array.isArray(v)) {
    for (const k in v) flat(v[k], p ? p + '.' + k : k, out);
  } else {
    out[p] = v;
    if (!seen.has(p)) { seen.add(p); keys.push(p); }
  }
}
const flatRows = rows.map(r => { const o = {}; flat(r, '', o); return o; });
function cell(v) {
  if (v === undefined || v === null) return '';
  const s = Array.isArray(v) ? JSON.stringify(v) : String(v);
  return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}
const lines = [keys.join(',')];
for (const r of flatRows) lines.push(keys.map(k => cell(r[k])).join(','));
process.stdout.write(lines.join('\n') + '\n');
