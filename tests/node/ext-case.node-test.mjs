import test from 'node:test';
import assert from 'node:assert/strict';
import { condMatches } from '../../src/main/rules.ts';
import { localNLSearch, parseQuery } from '../../src/main/nlsearch.ts';

const item = (over = {}) => ({
  path: 'C:/d/A.PDF', name: 'A', ext: '.PDF', isDir: false, category: 'doc',
  size: 100, mtime: Date.now(), source: 'desktop', ...over
});

test('扩展名大小写不影响规则匹配（.PDF 应命中 pdf）', () => {
  assert.equal(condMatches({ field: 'ext', op: 'in', value: 'pdf' }, item()), true);
  assert.equal(condMatches({ field: 'ext', op: 'in', value: 'PDF,TXT' }, item()), true);
  assert.equal(condMatches({ field: 'ext', op: 'in', value: 'docx' }, item()), false);
});
test('自然语言搜索按小写扩展名过滤', () => {
  const q = parseQuery('找 pdf');
  assert.ok(q.exts?.includes('.pdf'));
  const hits = localNLSearch([item(), item({ path: 'C:/d/b.txt', name: 'b', ext: '.txt' })], '找 pdf');
  assert.equal(hits.length, 1);
  assert.equal(hits[0].name, 'A');
});
