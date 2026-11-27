'use strict';
const assert = require('node:assert/strict');
const bank = require('../data/content-bank');
const added = require('../data/v14-content');
const songs = require('../data/music-expansion');
assert.equal(added.QUIZ.length, 15);
assert.equal(added.TF.length, 12);
assert.equal(added.LIAR.length, 5);
assert.equal(added.EMOJI.length, 10);
assert.ok(songs.some(x => x.artist === 'Gülşen' && x.title === 'Bangır Bangır'));
assert.ok(songs.some(x => x.artist === 'Simge' && x.title === 'Aşkın Olayım'));
assert.ok(songs.some(x => x.artist === 'Tarkan' && x.title === 'Geççek'));
for (const q of added.QUIZ) {
  assert.ok(q.t && q.o.length === 4 && q.v >= 0 && q.v < 4 && q.x);
  assert.equal(new Set(q.o).size, 4);
}
for (const q of added.TF) assert.equal(typeof q.v, 'boolean');
for (const q of added.LIAR) assert.ok(q.o.length === 4 && q.v >= 0 && q.v < 4);
for (const q of added.EMOJI) {
  assert.ok((q.t.match(/\p{Extended_Pictographic}/gu) || []).length >= 5);
}
const server = require('node:fs').readFileSync(require('node:path').join(__dirname, '..', 'server.js'), 'utf8');
const html = require('node:fs').readFileSync(require('node:path').join(__dirname, '..', 'index.html'), 'utf8');
assert.match(server, /v14Content\.QUIZ/);
assert.match(server, /v14Content\.TF/);
assert.match(server, /v14Content\.LIAR/);
assert.match(server, /v14Content\.EMOJI/);
assert.match(server, /imgA && imgB && imgA !== imgB/);
assert.match(server, /triedPairs/);
assert.match(server, /sameGender/);
assert.match(server, /alternatives\.slice\(0, 3\)/);
assert.match(server, /images: \[pair\.imgA, pair\.imgB\]/);
assert.match(html, /class="merge-base"/);
assert.match(html, /class="merge-features"/);
assert.match(html, /function filmUI|const filmUI/);
assert.match(html, /Kaynak notu/);
console.log('V14 content + film/celebrity rendering guard tests passed.');
