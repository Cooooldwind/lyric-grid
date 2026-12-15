import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fillCellRange, splitCellCharacters } from '../lib/cells.ts';

test('splits a multi-character Chinese input into individual cells', () => {
  assert.deepEqual(splitCellCharacters('你好世界'), ['你', '好', '世', '界']);
});

test('fills multiple cells at once from the first cell', () => {
  const result = fillCellRange(['', '', '', '', ''], 0, '你好世界');
  assert.deepEqual(result.target, ['你', '好', '世', '界', '']);
  assert.equal(result.lastIndex, 3);
  assert.equal(result.nextIndex, 4);
});

test('fills from a middle cell and extends the grid when needed', () => {
  const result = fillCellRange(['告', '诉', ''], 1, '我为何');
  assert.deepEqual(result.target, ['告', '我', '为', '何']);
  assert.equal(result.lastIndex, 3);
  assert.equal(result.nextIndex, 4);
});

test('ignores whitespace and replaces the last character when single input arrives', () => {
  assert.deepEqual(fillCellRange(['告', '诉'], 1, '诉 我').target, ['告', '诉', '我']);
  assert.deepEqual(fillCellRange(['告', '诉'], 0, '你').target, ['你', '诉']);
});

test('clearing a cell leaves the other cells intact', () => {
  assert.deepEqual(fillCellRange(['告', '诉', '我'], 1, ''), {
    target: ['告', '', '我'],
    lastIndex: 1,
    nextIndex: 1,
  });
});

test('keeps astral characters (e.g. emoji) as one cell', () => {
  const result = fillCellRange(['', ''], 0, '歌🎵');
  assert.deepEqual(result.target, ['歌', '🎵']);
  assert.equal(result.lastIndex, 1);
});
