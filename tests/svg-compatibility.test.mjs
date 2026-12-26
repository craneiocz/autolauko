import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import test from 'node:test';
import { pathToFileURL } from 'node:url';

// Test the optimizer Astro actually uses, including its scoped security overrides.
const requireFromAstro = createRequire(import.meta.resolve('astro'));
const { optimize } = await import(pathToFileURL(requireFromAstro.resolve('svgo')).href);
const fixtures = JSON.parse(readFileSync(new URL('./fixtures/svg-optimization.json', import.meta.url), 'utf8'));

for (const fixture of fixtures) {
  test(`SVG security update preserves ${fixture.name}`, () => {
    const result = optimize(fixture.svg, { multipass: true });
    assert.equal(result.data, fixture.expected);
  });
}
