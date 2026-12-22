import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const slugs = JSON.parse(readFileSync('wiki/index.json', 'utf8'));
assert(Array.isArray(slugs) && slugs.includes('site-info'));
assert(slugs.length <= 200);
const reserved = ['velvet-align', 'retcon', 'garage-rag'];
assert(!slugs.some(slug => reserved.includes(slug)), 'A project already uses this slug');
assert.deepEqual(slugs.map(s => s + '.md').sort(), readdirSync('wiki').filter(f => f !== 'index.json').sort());
for (const slug of slugs) {
  assert.match(slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
  const body = readFileSync('wiki/' + slug + '.md', 'utf8');
  assert.match(body, /^# [^\n]+\n\n\S/);
  assert.equal(body.match(/^# /gm)?.length, 1);
  assert.doesNotMatch(body, /!\[|<\/?[a-z]|^\s*\[.+\]:/im);
  for (const [, href] of body.matchAll(/\]\(([^)]*)\)/g)) {
    if (slugs.some(s => href === s + '.md')) continue;
    assert.match(href, /^https:\/\/[^\s]+$/, slug + ': invalid link ' + href);
    new URL(href);
  }
}
