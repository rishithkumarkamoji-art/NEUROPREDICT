import assert from 'node:assert/strict';
import test from 'node:test';
import { formatCsvCell } from '../services/csvExport.ts';

test('CSV cells escape commas, quotes, and line breaks', () => {
  assert.equal(formatCsvCell('Alice'), 'Alice');
  assert.equal(formatCsvCell('Doe, Jane'), '"Doe, Jane"');
  assert.equal(formatCsvCell('A "quoted" name'), '"A ""quoted"" name"');
  assert.equal(formatCsvCell('first\r\nsecond'), '"first\r\nsecond"');
  assert.equal(formatCsvCell(82.5), '82.5');
});

test('CSV cells neutralize spreadsheet formulas in text', () => {
  for (const value of ['=1+1', '+SUM(A1)', '-1+2', '@SUM(A1)', '  =1+1', '\t=1+1', '＝1+1']) {
    assert.equal(formatCsvCell(value), "'" + value);
  }
  assert.equal(formatCsvCell('=SUM(1,2)'), "\"'=SUM(1,2)\"");
  assert.equal(formatCsvCell(-12), '-12');
});
