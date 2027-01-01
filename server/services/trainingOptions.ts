export interface TrainingOptions {
  epochs: number;
  batchSize: number;
  learningRate: number;
  datasetSize: number;
  seed: number;
}

const DEFAULTS: TrainingOptions = {
  epochs: 35,
  batchSize: 32,
  learningRate: 0.001,
  datasetSize: 1200,
  seed: 20260417,
};

// Bounds match the training service's supported ranges.
const LIMITS: Record<keyof TrainingOptions, { min: number; max: number; integer: boolean }> = {
  epochs: { min: 5, max: 120, integer: true },
  batchSize: { min: 8, max: 128, integer: true },
  learningRate: { min: 0.0001, max: 0.05, integer: false },
  datasetSize: { min: 1000, max: 3000, integer: true },
  seed: { min: 0, max: 4294967295, integer: true },
};

export function validateTrainingOptions(input: unknown):
  | { valid: true; options: TrainingOptions }
  | { valid: false; error: string } {
  if (input === null || typeof input !== 'object' || Array.isArray(input)) {
    return { valid: false, error: 'Training options must be an object.' };
  }

  const values = input as Record<string, unknown>;
  const options = { ...DEFAULTS };
  for (const key of Object.keys(LIMITS) as (keyof TrainingOptions)[]) {
    const value = values[key];
    if (value === undefined) continue;
    const { min, max, integer } = LIMITS[key];
    if (
      typeof value !== 'number' || !Number.isFinite(value) ||
      (integer && !Number.isSafeInteger(value)) || value < min || value > max
    ) {
      return {
        valid: false,
        error: `${key} must be a finite ${integer ? 'integer' : 'number'} between ${min} and ${max}.`,
      };
    }
    options[key] = value;
  }
  return { valid: true, options };
}
