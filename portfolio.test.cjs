const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const read = (file) => fs.readFileSync(path.join(__dirname, file), 'utf8');

test('footer displays the current year', () => {
  const year = { textContent: '' };
  vm.runInNewContext(read('script.js'), {
    document: { querySelector: () => year, querySelectorAll: () => [] },
    Date,
  });
  assert.equal(year.textContent, new Date().getFullYear());
});

test('footer script tolerates a missing year element', () => {
  assert.doesNotThrow(() => vm.runInNewContext(read('script.js'), {
    document: { querySelector: () => null, querySelectorAll: () => [] },
    Date,
  }));
});

test('navigation targets and profile links are present', () => {
  const html = read('index.html');
  for (const id of ['about', 'expertise', 'work', 'contact']) {
    assert.match(html, new RegExp(`href="#${id}"`));
    assert.match(html, new RegExp(`id="${id}"`));
  }
  for (const id of ['about', 'expertise', 'experience', 'work', 'contact']) {
    assert.match(html, new RegExp(`href="#${id}"`));
    assert.match(html, new RegExp(`id="${id}"`));
  }
  assert.ok(html.includes('https://github.com/pradeep-kaloori'));
  assert.ok(html.includes('https://www.linkedin.com/in/pradeep-k-2146a7159/'));
});