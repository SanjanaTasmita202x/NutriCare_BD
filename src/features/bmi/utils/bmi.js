/**
 * Pure BMI calculation and WHO category classification matching js/bmi.js.
 */
function parsePositiveNumber(rawValue) {
  if (rawValue === null || rawValue === undefined) return NaN;
  const trimmed = String(rawValue).trim();
  if (!trimmed) return NaN;
  const num = Number(trimmed);
  return Number.isFinite(num) && num > 0 ? num : NaN;
}

export function calculateBmi(rawHeight, rawWeight) {
  const heightCm = parsePositiveNumber(rawHeight);
  const weightKg = parsePositiveNumber(rawWeight);

  if (!Number.isFinite(heightCm) || !Number.isFinite(weightKg)) {
    return {
      ok: false,
      error: 'Please enter valid positive numbers for both height and weight.',
    };
  }

  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  if (!Number.isFinite(bmi)) {
    return {
      ok: false,
      error: 'Please enter valid positive numbers for both height and weight.',
    };
  }

  const bmiRounded = bmi.toFixed(1);
  const roundedBmi = Number(bmiRounded);

  let category = '';
  if (roundedBmi < 18.5) {
    category = 'Underweight';
  } else if (roundedBmi < 25) {
    category = 'Normal';
  } else if (roundedBmi < 30) {
    category = 'Overweight';
  } else {
    category = 'Obese';
  }

  return {
    ok: true,
    bmi,
    bmiRounded,
    category,
  };
}
