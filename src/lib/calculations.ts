import type { Activity, Meal, Supplement, User } from '../types';

export function sumCalories(items: Array<{ calories: number }>): number {
  return items.reduce((total, item) => total + item.calories, 0);
}

export function totalNutritionCalories(meals: Meal[]): number {
  return sumCalories(meals);
}

export function totalSupplementCalories(supplements: Supplement[]): number {
  return sumCalories(supplements);
}

export function totalBurnedCalories(activities: Activity[]): number {
  return sumCalories(activities);
}

export function netCalories(meals: Meal[], supplements: Supplement[], activities: Activity[]): number {
  return (
    totalNutritionCalories(meals) +
    totalSupplementCalories(supplements) -
    totalBurnedCalories(activities)
  );
}

export function calculateBMI(user: Pick<User, 'weight' | 'height'>): number {
  const heightInMeters = user.height / 100;
  return user.weight / (heightInMeters * heightInMeters);
}

export function groupSumByKey<T>(
  items: T[],
  getKey: (item: T) => string,
  getValue: (item: T) => number,
): Record<string, number> {
  return items.reduce<Record<string, number>>((groups, item) => {
    const key = getKey(item);
    groups[key] = (groups[key] ?? 0) + getValue(item);
    return groups;
  }, {});
}
