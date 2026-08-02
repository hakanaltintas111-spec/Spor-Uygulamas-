import type { Activity, Meal, Supplement, User } from '../types';

export const initialUser: User = {
  name: 'Ahmet Yılmaz',
  height: 181,
  weight: 78,
  age: 27,
  health: 'Sağ dizde geçmiş bir menisküs ameliyatı, alt gövde antrenmanlarında dikkatli yüklenme.',
};

export const initialMeals: Meal[] = [
  { id: 'm1', category: 'Kahvaltı', name: 'Yulaf, muz ve yumurta', time: '07:30', calories: 480 },
  { id: 'm2', category: 'Öğle Yemeği', name: 'Tavuk göğsü, bulgur pilavı, salata', time: '12:45', calories: 720 },
  { id: 'm3', category: 'Ara Öğün', name: 'Yoğurt ve badem', time: '16:00', calories: 220 },
  { id: 'm4', category: 'Akşam Yemeği', name: 'Somon, tatlı patates, brokoli', time: '19:30', calories: 650 },
];

export const initialSupplements: Supplement[] = [
  { id: 's1', type: 'Whey Protein', amount: '30 g', time: '08:00', calories: 120 },
  { id: 's2', type: 'Kreatin', amount: '5 g', time: '08:00', calories: 0 },
  { id: 's3', type: 'Karbonhidrat Tozu', amount: '40 g', time: '17:30', calories: 160 },
  { id: 's4', type: 'BCAA / EAA', amount: '10 g', time: '17:45', calories: 20 },
];

export const initialActivities: Activity[] = [
  { id: 'a1', type: 'Ağırlık Antrenmanı', duration: 70, calories: 480 },
  { id: 'a2', type: 'Koşu', duration: 30, calories: 320 },
  { id: 'a3', type: 'Esneme', duration: 15, calories: 40 },
];
