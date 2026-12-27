/**
 * Pure BMR, TDEE, and Weight Goal calculation helpers matching js/bmr.js.
 */

export const ACTIVITY_LEVELS = [
  { value: '1.2', label: 'Sedentary \u2014 little or no exercise' },
  { value: '1.375', label: 'Lightly Active \u2014 light exercise 1\u20133 days/week' },
  { value: '1.55', label: 'Moderately Active \u2014 moderate exercise 3\u20135 days/week' },
  { value: '1.725', label: 'Very Active \u2014 hard exercise 6\u20137 days/week' },
  {
    value: '1.9',
    label: 'Extra Active \u2014 very hard physical activity / physically demanding work',
  },
];

export const WEIGHT_GOALS = [
  { value: 'lose', label: 'Lose Weight' },
  { value: 'maintain', label: 'Maintain Weight' },
  { value: 'gain', label: 'Gain Weight' },
];

/**
 * Computes raw unrounded BMR using Mifflin-St Jeor equation.
 */
export function calculateRawBmr({ age, gender, heightCm, weightKg }) {
  const parsedAge = parseInt(age, 10);
  const parsedHeight = parseFloat(heightCm);
  const parsedWeight = parseFloat(weightKg);

  if (
    isNaN(parsedAge) ||
    isNaN(parsedHeight) ||
    isNaN(parsedWeight) ||
    parsedAge <= 0 ||
    parsedHeight <= 0 ||
    parsedWeight <= 0
  ) {
    return null;
  }

  if (gender === 'male') {
    return 10 * parsedWeight + 6.25 * parsedHeight - 5 * parsedAge + 5;
  }
  return 10 * parsedWeight + 6.25 * parsedHeight - 5 * parsedAge - 161;
}

/**
 * Validates inputs and calculates rounded BMR matching js/bmr.js calculateBMR().
 */
export function calculateBmr({ age, gender, heightCm, weightKg }) {
  const rawBmr = calculateRawBmr({ age, gender, heightCm, weightKg });
  if (rawBmr === null) {
    return {
      ok: false,
      error: 'Please enter valid positive numbers for age, height, and weight.',
    };
  }

  return {
    ok: true,
    rawBmr,
    bmrRounded: Math.round(rawBmr),
    age: parseInt(age, 10),
    heightCm: parseFloat(heightCm),
    weightKg: parseFloat(weightKg),
    gender,
  };
}

/**
 * Validates BMR, activity multiplier, goal, and target weight; computes TDEE and goal plan.
 * Matches js/bmr.js calculateGoal() including under-18 advisory suppression.
 */
export function calculateGoalPlan({
  age,
  gender,
  heightCm,
  weightKg,
  activityMultiplier,
  goal,
  targetWeight,
}) {
  const rawBmr = calculateRawBmr({ age, gender, heightCm, weightKg });
  if (rawBmr === null) {
    return {
      ok: false,
      maintenanceKcal: null,
      error: 'Please calculate a valid BMR first by entering age, height, and weight.',
    };
  }

  const parsedAge = parseInt(age, 10);
  const parsedHeight = parseFloat(heightCm);
  const currentWeight = parseFloat(weightKg);
  const parsedActivity = parseFloat(activityMultiplier);
  const tdee = Math.round(rawBmr * parsedActivity);

  const rawTargetStr = targetWeight !== undefined && targetWeight !== null ? String(targetWeight) : '';
  let resolvedTarget = parseFloat(rawTargetStr);

  if (isNaN(resolvedTarget) || resolvedTarget <= 0) {
    if (goal === 'maintain' && rawTargetStr.trim() === '') {
      resolvedTarget = currentWeight;
    } else {
      return {
        ok: false,
        maintenanceKcal: tdee,
        error: 'Please enter a valid target weight.',
      };
    }
  }

  if (goal === 'lose' && resolvedTarget >= currentWeight) {
    return {
      ok: false,
      maintenanceKcal: tdee,
      error: 'For weight loss, your target weight should be lower than your current weight.',
    };
  }

  if (goal === 'gain' && resolvedTarget <= currentWeight) {
    return {
      ok: false,
      maintenanceKcal: tdee,
      error: 'For weight gain, your target weight should be higher than your current weight.',
    };
  }

  if (goal === 'maintain' && resolvedTarget !== currentWeight) {
    return {
      ok: false,
      maintenanceKcal: tdee,
      error: 'To maintain weight, your target weight should match your current weight.',
    };
  }

  // Minor check (< 18): preserve age restrictions; display advisory and suppress planning/RPC
  if (parsedAge < 18) {
    return {
      ok: true,
      isMinor: true,
      maintenanceKcal: tdee,
      assessmentText:
        'Calorie and weight goals for people under 18 are different because the body is still growing. Please discuss weight changes with a qualified healthcare professional.',
      caloriesText: '--',
      progressText: '--',
      planningTarget: null,
      resolvedTargetWeight: resolvedTarget,
    };
  }

  const heightM = parsedHeight / 100;
  const targetBmi = resolvedTarget / (heightM * heightM);

  let assessmentText = '';
  if (targetBmi < 18.5) {
    assessmentText =
      'This target may not be appropriate based on the information provided. The target weight results in a BMI below the commonly used healthy range. Consider discussing your weight goal with a qualified healthcare professional.';
  } else if (targetBmi >= 18.5 && targetBmi <= 24.9) {
    assessmentText = 'Your target appears reasonable based on the information provided.';
  } else if (targetBmi >= 25 && targetBmi <= 29.9) {
    assessmentText =
      'Your target is above the commonly used healthy BMI range. Consider discussing your weight goal with a qualified healthcare professional.';
  } else {
    assessmentText =
      'This target may not be appropriate based on the information provided. Consider discussing your weight goal with a qualified healthcare professional.';
  }

  let caloriesText = '';
  let progressText = '';
  let planningTarget = null;

  if (goal === 'lose') {
    const lower = tdee - 500;
    const upper = tdee - 300;
    caloriesText = `${lower}\u2013${upper} kcal/day`;
    progressText = 'About 0.25\u20130.5 kg/week';
    planningTarget = Math.round((lower + upper) / 2);
  } else if (goal === 'gain') {
    const lower = tdee + 200;
    const upper = tdee + 300;
    caloriesText = `${lower}\u2013${upper} kcal/day`;
    progressText = 'About 0.2\u20130.3 kg/week';
    planningTarget = Math.round((lower + upper) / 2);
  } else {
    caloriesText = `${tdee} kcal/day`;
    progressText = 'Weight maintenance';
    planningTarget = tdee;
  }

  return {
    ok: true,
    isMinor: false,
    maintenanceKcal: tdee,
    assessmentText,
    caloriesText,
    progressText,
    planningTarget,
    resolvedTargetWeight: resolvedTarget,
    targetBmi,
  };
}
