#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const PLUGINS_DIR = path.join(process.cwd(), 'plugins');
const OUT = path.join(process.cwd(), 'docs/plugins/commands.md');

function readFile(file) {
  try { return fs.readFileSync(file, 'utf8'); } catch { return ''; }
}

function extractBlocks(source) {
  const blocks = [];
  const regex = /cmd\s*\(\s*\{[\s\S]*?\}\s*,/g;
  let m;
  while ((m = regex.exec(source))) {
    blocks.push(m[0]);
  }
  return blocks;
}

function pickString(field, block) {
  const rx = new RegExp(`${field}\\s*:\\s*['\"]([^'\"]+)['\"]`);
  const m = block.match(rx);
  return m ? m[1] : '';
}

function pickArray(field, block) {
  const rx = new RegExp(`${field}\\s*:\\s*\\[([^\\]]*)\\]`);
  const m = block.match(rx);
  if (!m) return [];
  const inner = m[1].trim();
  if (!inner) return [];
  return inner
    .split(',')
    .map(s => s.trim())
    .map(s => s.replace(/^['\"]|['\"]$/g, ''))
    .filter(Boolean);
}

function buildDoc(entries) {
  const lines = [];
  lines.push('# Commands');
  lines.push('');
  const byCat = {};
  for (const e of entries) {
    const cat = e.category || 'misc';
    byCat[cat] = byCat[cat] || [];
    byCat[cat].push(e);
  }
  for (const cat of Object.keys(byCat).sort()) {
    lines.push(`## ${cat}`);
    lines.push('');
    for (const e of byCat[cat].sort((a,b)=>a.pattern.localeCompare(b.pattern))) {
      const aliases = e.alias.length ? ` (aliases: ${e.alias.join(', ')})` : '';
      const use = e.use ? `\n- Usage: ${e.use}` : '';
      lines.push(`- **.${e.pattern}**${aliases}\n  - ${e.desc || ''}${use}`);
    }
    lines.push('');
  }
  return lines.join('\n');
}

function main() {
  if (!fs.existsSync(PLUGINS_DIR)) {
    console.error('Plugins dir not found:', PLUGINS_DIR);
    process.exit(1);
  }
  const files = fs.readdirSync(PLUGINS_DIR).filter(f => f.endsWith('.js'));
  const entries = [];
  for (const f of files) {
    const src = readFile(path.join(PLUGINS_DIR, f));
    for (const block of extractBlocks(src)) {
      const pattern = pickString('pattern', block);
      if (!pattern) continue;
      const desc = pickString('desc', block) || pickString('description', block);
      const category = pickString('category', block);
      const use = pickString('use', block);
      const alias = pickArray('alias', block);
      entries.push({ pattern, desc, category, use, alias });
    }
  }
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, buildDoc(entries));
  console.log(`Wrote ${OUT}`);
}

main();
