import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { extractText } from '../../src/main/extract.ts';

test('UTF-16 LE BOM 文本能解码，且不残留 BOM', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'aid-u16-'));
  try {
    const f = join(dir, 'le.txt');
    await writeFile(f, Buffer.from('\ufeff你好\n世界', 'utf16le'));
    const r = await extractText(f);
    assert.equal(r.text, '你好\n世界');
    assert.equal(r.text.charCodeAt(0) === 0xfeff, false);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
test('UTF-16 BE BOM 文本能解码', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'aid-be-'));
  try {
    const f = join(dir, 'be.txt');
    const s = '\ufeff你好';
    const buf = Buffer.alloc(s.length * 2);
    for (let i = 0; i < s.length; i++) buf.writeUInt16BE(s.charCodeAt(i), i * 2);
    await writeFile(f, buf);
    assert.equal((await extractText(f)).text, '你好');
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
