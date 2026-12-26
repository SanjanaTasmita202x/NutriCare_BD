/**
 * Pure BMI calculation and WHO category classification matching js/bmi.js.
 */
export function calculateBmi(rawHeight, rawWeight) {
  const heightCm = parseFloat(rawHeight);
  const weightKg = parseFloat(rawWeight);

  if (isNaN(heightCm) || isNaN(weightKg) || heightCm <= 0 || weightKg <= 0) {
    return {
      ok: false,
      error: 'Please enter valid positive numbers for both height and weight.',
    };
  }

  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  const bmiRounded = bmi.toFixed(1);

  let category = '';
  if (bmi < 18.5) {
    category = 'Underweight';
  } else if (bmi >= 18.5 && bmi <= 24.9) {
    category = 'Normal';
  } else if (bmi >= 25 && bmi <= 29.9) {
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
