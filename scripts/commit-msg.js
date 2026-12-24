#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const messageFile = process.argv[2];
if (!messageFile) {
  process.exit(0);
}

const current = fs.readFileSync(messageFile, 'utf8');
const written = current
  .split('\n')
  .filter((line) => !line.startsWith('#'))
  .join('')
  .trim();

if (written !== '') {
  process.exit(0);
}

const templateFile = path.join(path.dirname(fileURLToPath(import.meta.url)), 'commit-template.txt');
if (!fs.existsSync(templateFile)) {
  process.exit(0);
}

fs.writeFileSync(messageFile, `${fs.readFileSync(templateFile, 'utf8')}${current}`);
