import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { extractText } from '../../src/main/extract.ts';

test('CRLF 与孤立 CR 都变成换行，不会把两行粘在一起', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'aid-cr-'));
  try {
    const crlf = join(dir, 'a.txt');
    await writeFile(crlf, Buffer.from('第一行\r\n第二行\r\n'));
    assert.equal((await extractText(crlf)).text, '第一行\n第二行');
    const cr = join(dir, 'b.txt');
    await writeFile(cr, Buffer.from('第一行\r第二行\r'));
    assert.equal((await extractText(cr)).text, '第一行\n第二行');
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
test('纯 LF 文本保持换行，连续空行压缩', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'aid-lf-'));
  try {
    const f = join(dir, 'c.txt');
    await writeFile(f, 'a\n\n\n\nb\n');
    assert.equal((await extractText(f)).text, 'a\n\nb');
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
