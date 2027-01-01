import assert from 'node:assert/strict';
import test from 'node:test';
import { parsePagination } from '../services/pagination.ts';

test('pagination applies endpoint defaults and caps limits', () => {
  assert.deepEqual(parsePagination({}, 12), { valid: true, page: 1, limit: 12 });
  assert.deepEqual(parsePagination({ page: '2', limit: '25' }, 15), {
    valid: true, page: 2, limit: 25,
  });
  assert.deepEqual(parsePagination({ limit: '500' }, 15), { valid: true, page: 1, limit: 100 });
});

test('pagination rejects malformed and unsafe query values', () => {
  for (const value of ['', ' ', 'abc', '1.5', '-1', '0', ['2'], {}, null, Infinity, NaN]) {
    assert.equal(parsePagination({ page: value }, 12).valid, false);
    assert.equal(parsePagination({ limit: value }, 12).valid, false);
  }
  assert.equal(parsePagination({ page: Number.MAX_SAFE_INTEGER }, 12).valid, false);
});
