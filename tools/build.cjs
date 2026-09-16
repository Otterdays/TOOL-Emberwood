'use strict';
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');

const png = fs.readFileSync(path.join(root, 'forest.png'));
const artwork = 'data:image/png;base64,' + png.toString('base64');
fs.writeFileSync(
  path.join(root, 'forest-source.js'),
  'window.emberwoodArtwork=' + JSON.stringify(artwork) + ';\n'
);

const props = JSON.parse(fs.readFileSync(path.join(root, 'LivelyProperties.json'), 'utf8'));
const settings = {};
const limits = {};
for (const [name, control] of Object.entries(props)) {
  settings[name] = control.value;
  if (control.type === 'slider') limits[name] = [control.min, control.max];
}
fs.writeFileSync(
  path.join(root, 'wallpaper-defaults.js'),
  "'use strict';\n" +
    'window.emberwoodDefaults=' + JSON.stringify(settings) + ';\n' +
    'window.emberwoodLimits=' + JSON.stringify(limits) + ';\n'
);
console.log('Built forest-source.js and wallpaper-defaults.js from forest.png + LivelyProperties.json');
