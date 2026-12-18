import fs from 'node:fs';
import path from 'node:path';

const root = path.dirname(new URL(import.meta.url).pathname);
const sitesDir = path.join(root, 'sites');
const distDir = path.join(root, 'dist');

const META_RE = /==(UserScript|UserCSS)==([\s\S]+?)==\/\1==/i;

function parseEntry(source, filePath) {
  const match = source.match(META_RE);
  if (!match) {
    throw new Error(`Missing metadata block in ${filePath}`);
  }
  const type = match[1].toLowerCase();
  const isJs = type === 'userscript';
  const entry = {
    allFrames: false,
    connect: [],
    container: [],
    excludeGlobs: [],
    excludeMatches: [],
    excludes: [],
    grant: [],
    group: [],
    i18n: { name: {}, description: {} },
    includeGlobs: [],
    includes: [],
    injectInto: '',
    matchAboutBlank: false,
    matches: [],
    metaURL: '',
    name: '',
    origin: '',
    require: [],
    resource: {},
    runAt: isJs ? 'document_idle' : 'document_start',
    unwrap: false,
    updateURL: '',
    uploadURL: '',
    userMeta: '',
    userVar: {},
    version: '',
    autoUpdate: false,
    enabled: true,
    error: '',
    storage: {},
    js: isJs ? source : '',
    css: isJs ? '' : source,
    style: '',
  };

  for (const rawLine of match[2].split(/\r?\n/)) {
    const line = rawLine.replace(/^\s*(?:\/\/|\*)\s*/, '').trim();
    const m = line.match(/^@([A-Za-z-]+)\s+(.+)$/);
    if (!m) continue;
    const [, key, value] = m;
    switch (key) {
      case 'name':
        entry.name = value.trim();
        break;
      case 'version':
        entry.version = value.trim();
        break;
      case 'match':
        entry.matches.push(value.trim());
        break;
      case 'exclude-match':
        entry.excludeMatches.push(value.trim());
        break;
      case 'run-at':
        entry.runAt = value.trim().replace(/-/g, '_');
        break;
      case 'grant':
        if (value.trim() !== 'none') entry.grant.push(value.trim());
        break;
      case 'allFrames':
        entry.allFrames = value.trim() === 'true';
        break;
      case 'inject-into':
        entry.injectInto = value.trim();
        break;
      case 'updateURL':
      case 'downloadURL':
        entry.updateURL = value.trim();
        break;
    }
  }

  if (!entry.name) throw new Error(`Missing @name in ${filePath}`);
  if (!entry.matches.length) throw new Error(`Missing @match in ${filePath}`);
  return entry;
}

const bundle = {};
const siteNames = fs.readdirSync(sitesDir).sort();

for (const site of siteNames) {
  const dir = path.join(sitesDir, site);
  if (!fs.statSync(dir).isDirectory()) continue;
  const files = fs.readdirSync(dir)
    .filter((f) => f.endsWith('.user.css') || f.endsWith('.user.js'))
    .sort();
  for (const file of files) {
    const full = path.join(dir, file);
    const source = fs.readFileSync(full, 'utf8');
    const entry = parseEntry(source, full);
    bundle[`_${entry.name}`] = entry;
  }
}

fs.mkdirSync(distDir, { recursive: true });
const outPath = path.join(distDir, 'firemonkey-backup.json');
fs.writeFileSync(outPath, `${JSON.stringify(bundle, null, 2)}\n`, 'utf8');
console.log(`Built ${outPath} with ${Object.keys(bundle).length} entries:`, Object.keys(bundle));
