'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const i18n = require('../lib/i18n.js');

test.afterEach(() => i18n.setLanguage('en'));

test('English is the key, Polish is looked up, parameters are filled in', () => {
  assert.equal(i18n.t('Loaded {n} messages from conversation', { n: 3 }), 'Loaded 3 messages from conversation');
  i18n.setLanguage('pl');
  assert.equal(i18n.t('Loaded {n} messages from conversation', { n: 3 }), 'Wczytane wiadomości: 3');
  assert.equal(i18n.t('something untranslated'), 'something untranslated');
});

test('every string passed to t() has a Polish translation', () => {
  i18n.setLanguage('pl');
  const root = path.resolve(__dirname, '..');
  const missing = [];

  for (const file of ['content.js', 'popup.js', 'background.js', 'lib/providers.js']) {
    const source = fs.readFileSync(path.join(root, file), 'utf8');
    for (const [, literal] of source.matchAll(/\bt\('((?:[^'\\]|\\.)*)'/g)) {
      const key = literal.replace(/\\(.)/g, '$1');
      if (i18n.t(key) === key) missing.push(`${file}: ${key}`);
    }
  }

  assert.deepEqual(missing, []);
});
