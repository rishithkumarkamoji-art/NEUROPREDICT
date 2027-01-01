import assert from 'node:assert/strict';
import test from 'node:test';
import { validateTrainingOptions } from '../services/trainingOptions.ts';

test('training options use defaults for omitted fields', () => {
  const result = validateTrainingOptions({});
  assert.deepEqual(result, {
    valid: true,
    options: { epochs: 35, batchSize: 32, learningRate: 0.001, datasetSize: 1200, seed: 20260417 },
  });
});

test('training options accept inclusive boundaries', () => {
  for (const options of [
    { epochs: 5, batchSize: 8, learningRate: 0.0001, datasetSize: 1000, seed: 0 },
    { epochs: 120, batchSize: 128, learningRate: 0.05, datasetSize: 3000, seed: 4294967295 },
  ]) {
    assert.deepEqual(validateTrainingOptions(options), { valid: true, options });
  }
});

test('training options reject invalid values for every field', () => {
  for (const key of ['epochs', 'batchSize', 'learningRate', 'datasetSize', 'seed']) {
    for (const value of [NaN, Infinity, -Infinity, null, '', '35', true, [], {}]) {
      const result = validateTrainingOptions({ [key]: value });
      assert.equal(result.valid, false, `${key} should reject ${String(value)}`);
      if (result.valid === false) assert.match(result.error, new RegExp(key));
    }
  }
  for (const options of [
    { epochs: 4 }, { epochs: 121 }, { epochs: 5.5 }, { batchSize: 7 },
    { batchSize: 129 }, { learningRate: 0 }, { learningRate: 0.051 },
    { datasetSize: 999 }, { datasetSize: 3001 }, { datasetSize: 1000.5 },
    { seed: -1 }, { seed: 4294967296 }, { seed: 1.5 },
  ]) {
    assert.equal(validateTrainingOptions(options).valid, false);
  }
  for (const input of [null, undefined, [], 'invalid']) {
    assert.equal(validateTrainingOptions(input).valid, false);
  }
});
