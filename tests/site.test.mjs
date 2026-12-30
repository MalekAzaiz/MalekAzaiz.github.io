// Checks the built site in dist/. Run `npm run build` first.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url);
const content = new URL('../src/content/projects/', import.meta.url);
const read = (path) => readFileSync(new URL(path, dist), 'utf8');
const field = (text, name) => text.match(new RegExp(`^${name}: *(.+)$`, 'm'))?.[1].replace(/^(["'])(.*)\1$/, '$2');

const projects = readdirSync(content)
  .filter((f) => f.endsWith('.md'))
  .map((f) => {
    const text = readFileSync(new URL(f, content), 'utf8');
    const links = ['demo', 'api', 'repo'].map((l) => field(text, l)).filter(Boolean);
    return { id: f.slice(0, -3), title: field(text, 'title'), proof: field(text, 'proof'), order: Number(field(text, 'order')), links };
  })
  .sort((a, b) => a.order - b.order);

const pages = { home: read('index.html') };
for (const p of projects) pages[p.id] = read(`projects/${p.id}/index.html`);

test('the home page lists every project, in order', () => {
  const found = [...pages.home.matchAll(/href="\/projects\/([^/"]+)\/"/g)].map((m) => m[1]);
  assert.deepEqual([...new Set(found)], projects.map((p) => p.id));
});

test('each home page card shows its proof', () => {
  for (const p of projects) assert.ok(p.proof && pages.home.includes(p.proof), p.id);
});

test('the link preview image exists', () => {
  assert.ok(pages.home.includes('content="https://malekazaiz.github.io/preview.png"'));
  assert.ok(existsSync(new URL('preview.png', dist)));
});

test('the home page shows the headline and contact links', () => {
  for (const text of ['Signal Processing &amp; Data Engineer', 'mailto:', 'github.com/', 'linkedin.com/in/'])
    assert.ok(pages.home.includes(text), text);
});

test('the home page shows the photo and education', () => {
  assert.match(pages.home, /<img[^>]*alt="Portrait of Malek Azaiz"/);
  assert.match(pages.home, /<h2[^>]*>Education<\/h2>/);
});

for (const p of projects) {
  test(`${p.id}: has every section`, () => {
    const html = pages[p.id];
    for (const h of ['The problem', 'What I built', 'Measured result', 'Tools'])
      assert.match(html, new RegExp(`<h2[^>]*>${h}</h2>`));
    assert.match(html, /<figure[^>]*>\s*<img[^>]*alt="[^"]{20,}"/);
  });

  test(`${p.id}: shows its links before the text, or no link list`, () => {
    for (const url of p.links) assert.ok(pages[p.id].includes(`href="${url}"`), url);
    const list = pages[p.id].indexOf('aria-label="Project links"');
    assert.equal(list > 0, p.links.length > 0);
    assert.ok(list < pages[p.id].indexOf('The problem</h2>'));
  });
}

for (const [name, html] of Object.entries(pages)) {
  test(`${name}: internal links and images exist`, () => {
    for (const [, path] of html.matchAll(/(?:href|src)="(\/[^"#]*)"/g)) {
      const target = path.endsWith('/') ? join(path, 'index.html') : path;
      assert.ok(existsSync(new URL('.' + target.replaceAll('\\', '/'), dist)), path);
    }
  });

  test(`${name}: the contents list matches the headings, in order`, () => {
    const toc = html.match(/<nav class="toc"[\s\S]*?<\/nav>/)[0];
    const targets = [...toc.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
    assert.deepEqual(targets, [...html.matchAll(/<h2[^>]*id="([^"]+)"/g)].map((m) => m[1]));
    assert.equal(targets.length, html.match(/<h2/g).length);
  });

  test(`${name}: no script, phone number or missing value`, () => {
    assert.doesNotMatch(html, /<script|tel:|\+33|undefined|\[object/);
  });
}
