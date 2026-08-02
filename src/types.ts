export interface User {
  name: string;
  height: number;
  weight: number;
  age: number;
  health: string;
}

export type MealCategory = 'Kahvaltı' | 'Öğle Yemeği' | 'Akşam Yemeği' | 'Ara Öğün';

export interface Meal {
  id: string;
  category: MealCategory;
  name: string;
  time: string;
  calories: number;
}

export type SupplementType = 'Whey Protein' | 'Kreatin' | 'Karbonhidrat Tozu' | 'BCAA / EAA';

export interface Supplement {
  id: string;
  type: SupplementType;
  amount: string;
  time: string;
  calories: number;
}

export type ActivityType = 'Ağırlık Antrenmanı' | 'Koşu' | 'Kardiyo' | 'Esneme';

export interface Activity {
  id: string;
  type: ActivityType;
  duration: number;
  calories: number;
}
