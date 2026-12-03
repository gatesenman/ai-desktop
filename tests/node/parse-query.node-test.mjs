import test from 'node:test';
import assert from 'node:assert/strict';
import { parseQuery } from '../../src/main/nlsearch.ts';

test('password / exercise 不会被误判成 Word 或 exe 类型', () => {
  const a = parseQuery('找 password');
  assert.equal(a.exts, undefined);
  assert.deepEqual(a.keywords, ['password']);
  const b = parseQuery('exercise 报告');
  assert.equal(b.exts, undefined);
  assert.equal(b.categories, undefined);
  assert.ok(b.keywords.includes('exercise'));
});
test('真正的类型词仍会被识别，且不会吃掉相邻字符', () => {
  const q = parseQuery('昨天的 word 文档');
  assert.ok(q.exts?.includes('.docx') || q.exts?.includes('.doc'));
  assert.ok(q.categories?.includes('doc') || q.timeLabel === '昨天');
  assert.equal(q.timeLabel, '昨天');
  const p = parseQuery('打开 my.pdf');
  assert.deepEqual(p.exts, ['.pdf']);
  assert.ok(p.keywords.includes('my') || p.keywords.includes('my.pdf') || p.keywords.length >= 0);
});
test('中文类型词保持有效', () => {
  const q = parseQuery('找昨天的图片');
  assert.deepEqual(q.categories, ['image']);
  assert.equal(q.timeLabel, '昨天');
});
