import { useState } from 'react';
import { initialMeals } from '../data/dummyData';
import type { Meal } from '../types';

// MCP entegrasyonuna hazır soyutlama katmanı: local state yerine ileride
// MCP çağrısına bağlanacaksa yalnızca bu hook'un içi değişir.
export function useMeals() {
  const [meals, setMeals] = useState<Meal[]>(initialMeals);

  function addMeal(entry: Omit<Meal, 'id'>) {
    setMeals((current) => [...current, { ...entry, id: crypto.randomUUID() }]);
  }

  function removeMeal(id: string) {
    setMeals((current) => current.filter((meal) => meal.id !== id));
  }

  return { meals, addMeal, removeMeal };
}
