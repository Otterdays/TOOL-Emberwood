'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');

const root = path.resolve(__dirname, '..');
const props = JSON.parse(fs.readFileSync(path.join(root, 'LivelyProperties.json'), 'utf8'));
const outDir = path.join(root, 'test-output');
fs.mkdirSync(outDir, {recursive: true});

(async () => {
  const browser = await chromium.launch({channel: 'msedge', headless: true});
  const page = await browser.newPage({viewport: {width: 1672, height: 941}});
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(pathToFileURL(path.join(root, 'index.html')).href);
  await page.waitForFunction(() => {
    const image = document.querySelector('#scene');
    return image && image.naturalWidth > 0 && typeof t === 'number';
  });
  await page.waitForTimeout(1200);
  const native = await page.screenshot({path: path.join(outDir, 'native.png')});
  await page.waitForTimeout(800);
  const later = await page.screenshot({path: path.join(outDir, 'native-later.png')});
  const state = await page.evaluate(() => ({
    imageLoaded: document.querySelector('img').naturalWidth,
    cssLoaded: getComputedStyle(document.body).backgroundColor,
    defaults: window.emberwoodDefaults,
    artwork: typeof window.emberwoodArtwork === 'string',
    webgl: !!gl,
    shaderLinked: !!(gl && program && gl.getProgramParameter(program, gl.LINK_STATUS)),
    volume: document.querySelector('#sound-volume').value,
    time: t
  }));
  await page.setViewportSize({width: 2560, height: 1080});
  await page.waitForTimeout(200);
  await page.screenshot({path: path.join(outDir, 'ultrawide.png')});
  await browser.close();

  const expected = Object.fromEntries(Object.entries(props).map(([name, control]) => [name, control.value]));
  const mismatch = JSON.stringify(state.defaults) !== JSON.stringify(expected);
  const cssOk = state.cssLoaded === 'rgb(3, 19, 27)';
  const framesDiffer = !native.equals(later);
  console.log(JSON.stringify({errors, framesDiffer, mismatch, cssOk, state}));
  if (errors.length || !framesDiffer || mismatch || !cssOk || !state.artwork || !state.shaderLinked) {
    process.exitCode = 1;
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
