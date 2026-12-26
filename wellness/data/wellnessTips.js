import { STORAGE_KEYS, getTodayDateString, safeGetItem, safeSetItem } from '../../../core/utils/storage.js';

export const WELLNESS_TIPS = [
  {
    emoji: '🌱',
    title: 'Wholesome Choice',
    text: 'Add seasonal leafy greens (Shak) and lentil soup (Dal) to your lunch for natural fiber and lasting energy.',
  },
  {
    emoji: '🌾',
    title: 'Mindful Grains',
    text: 'Opt for Atta Roti or red rice over refined flour for steady blood sugar and long-lasting fullness.',
  },
  {
    emoji: '💧',
    title: 'Daily Hydration',
    text: 'Drink plenty of water throughout the day to support kidney health, digestion, and natural uric acid clearance.',
  },
  {
    emoji: '🥣',
    title: 'Plant Protein',
    text: 'Enjoy a warm bowl of Masoor or Moong Dal to gain heart-healthy soluble fiber and wholesome protein.',
  },
  {
    emoji: '🥗',
    title: 'Fresh Refreshment',
    text: 'Pair your meals with crunchy cucumber (Shosha) and fresh lemon for hydration and better digestion.',
  },
  {
    emoji: '🍐',
    title: 'Seasonal Nutrition',
    text: 'Choose fresh local Guava (Peyara) or Papaya (Pepe) for an antioxidant-rich, high-fiber midday snack.',
  },
  {
    emoji: '🐟',
    title: 'Healthy Fats',
    text: 'Prepare local fish like Rui or Katla in a light, wholesome stew rather than deep-frying to protect heart health.',
  },
  {
    emoji: '🥛',
    title: 'Probiotic Balance',
    text: 'Include a small serving of unsweetened curd (Tok Doi) to promote healthy gut flora and digestion.',
  },
  {
    emoji: '🍽️',
    title: 'Portion Balance',
    text: 'Fill half your plate with colorful vegetables or Shak, and pair them with moderate portions of rice, Roti, and protein.',
  },
  {
    emoji: '🍳',
    title: 'Morning Fuel',
    text: 'Start your morning with a simple, balanced breakfast like an egg, Atta Roti, oats, or fruit instead of skipping your first meal.',
  },
  {
    emoji: '🥥',
    title: 'Lighter Drinks',
    text: 'Reach for plain water, fresh lemon water, or green coconut water (Dab) more often instead of bottled sodas and overly sweet tea.',
  },
  {
    emoji: '⏳',
    title: 'Mindful Eating',
    text: 'Eat at an unhurried pace and chew comfortably without scrolling on your phone so your body can naturally notice when you feel full.',
  },
  {
    emoji: '🥜',
    title: 'Smart Snacking',
    text: 'Keep roasted chana, puffed rice (Muri), or a small handful of peanuts nearby for afternoon hunger instead of deep-fried snacks.',
  },
  {
    emoji: '🚶',
    title: 'Active Movement',
    text: 'Aim for a brisk 20–30 minute walk, cycling, or simple home stretches most days of the week to stay active and energized.',
  },
  {
    emoji: '💻',
    title: 'Screen & Study Breaks',
    text: 'Step away from screens for a few minutes every hour while studying or working to stretch your shoulders and give your eyes a rest.',
  },
  {
    emoji: '🕰️',
    title: 'Steady Routine',
    text: 'Try keeping regular times for waking up, meals, and rest each day to support smooth digestion and steady daily energy.',
  },
  {
    emoji: '🌙',
    title: 'Lighter Late Nights',
    text: 'Keep evening meals moderate and try to finish eating 2–3 hours before bedtime so your body rests more comfortably.',
  },
  {
    emoji: '🧼',
    title: 'Clean Hands',
    text: 'Wash your hands thoroughly with soap and clean water before meals and after returning home from outside to support everyday hygiene.',
  },
  {
    emoji: '😴',
    title: 'Restful Sleep',
    text: 'Aim for 7–8 hours of regular sleep each night and dim bright phones before bed so you wake up refreshed.',
  },
  {
    emoji: '🌿',
    title: 'Calm Moments',
    text: 'Pause for a few slow, deep breaths, quiet reflection, or fresh air outside whenever daily studies or work start to feel stressful.',
  },
];

/**
 * Picks a new wellness tip index guaranteed to differ from the last displayed tip,
 * persisting the rotated index and date safely via storage helpers.
 */
export function rotateWellnessTipIndex(fallbackIndex = -1) {
  if (!WELLNESS_TIPS.length) return { index: 0, date: getTodayDateString() };

  const stored = safeGetItem(STORAGE_KEYS.WELLNESS_TIP_INDEX, null);
  let lastIndex = stored !== null ? parseInt(stored, 10) : fallbackIndex;
  if (isNaN(lastIndex)) lastIndex = fallbackIndex;

  let nextIndex = 0;
  if (WELLNESS_TIPS.length > 1) {
    if (lastIndex >= 0 && lastIndex < WELLNESS_TIPS.length) {
      const offset = 1 + Math.floor(Math.random() * (WELLNESS_TIPS.length - 1));
      nextIndex = (lastIndex + offset) % WELLNESS_TIPS.length;
    } else {
      nextIndex = Math.floor(Math.random() * WELLNESS_TIPS.length);
    }
  }

  const today = getTodayDateString();
  safeSetItem(STORAGE_KEYS.WELLNESS_TIP_INDEX, String(nextIndex));
  safeSetItem(STORAGE_KEYS.WELLNESS_TIP_DATE, today);

  return { index: nextIndex, date: today };
}
