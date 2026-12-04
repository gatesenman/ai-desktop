import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { canSummarize, extractText } from '../../src/main/extract.ts';

test('tsx/jsx/mjs 源码可以被总结和提取', async () => {
  assert.equal(canSummarize('App.tsx'), true);
  assert.equal(canSummarize('x.jsx'), true);
  assert.equal(canSummarize('x.mjs'), true);
  const dir = await mkdtemp(join(tmpdir(), 'aid-tsx-'));
  try {
    const f = join(dir, 'App.tsx');
    await writeFile(f, 'export const A = 1;\n');
    assert.equal((await extractText(f)).text, 'export const A = 1;');
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
test('已支持的 txt/md/ts 仍然可用；未知类型仍拒绝', () => {
  assert.equal(canSummarize('a.ts'), true);
  assert.equal(canSummarize('a.md'), true);
  assert.equal(canSummarize('a.bin'), false);
  assert.equal(canSummarize('photo.png'), false);
});
