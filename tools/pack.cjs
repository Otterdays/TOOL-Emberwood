'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const root = path.resolve(__dirname, '..');
require('./build.cjs');

const files = JSON.parse(fs.readFileSync(path.join(__dirname, 'package-files.json'), 'utf8'));
const staging = path.join(root, 'dist', 'package');
const zip = path.join(root, 'dist', 'Emberwood.zip');
fs.mkdirSync(path.join(root, 'dist'), {recursive: true});
fs.rmSync(staging, {recursive: true, force: true});
fs.mkdirSync(staging, {recursive: true});
for (const file of files) {
  const source = path.join(root, file);
  if (!fs.existsSync(source)) {
    if (file === 'campfire.wav') continue;
    throw new Error('Missing package file: ' + file);
  }
  fs.copyFileSync(source, path.join(staging, file));
}
if (fs.existsSync(zip)) fs.unlinkSync(zip);
execFileSync('powershell', [
  '-NoProfile',
  '-Command',
  "Compress-Archive -Path '" + staging.replace(/'/g, "''") + "\\*' -DestinationPath '" +
    zip.replace(/'/g, "''") + "'"
], {stdio: 'inherit'});
console.log('Packed ' + zip);
