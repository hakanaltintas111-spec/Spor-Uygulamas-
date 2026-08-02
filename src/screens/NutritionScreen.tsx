import { useState } from 'react';
import type { Meal, MealCategory } from '../types';
import { Card } from '../components/ui/Card';
import { Field, fieldInputClass } from '../components/ui/Field';
import { PrimaryButton } from '../components/ui/PrimaryButton';
import { EntryRow } from '../components/ui/EntryRow';
import { mealCategoryColors, colors } from '../theme/tokens';

const CATEGORIES: MealCategory[] = ['Kahvaltı', 'Öğle Yemeği', 'Akşam Yemeği', 'Ara Öğün'];

interface NutritionScreenProps {
  meals: Meal[];
  onAdd: (entry: Omit<Meal, 'id'>) => void;
  onRemove: (id: string) => void;
}

export function NutritionScreen({ meals, onAdd, onRemove }: NutritionScreenProps) {
  const [category, setCategory] = useState<MealCategory>('Kahvaltı');
  const [name, setName] = useState('');
  const [time, setTime] = useState('');
  const [calories, setCalories] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !time || !calories) return;
    onAdd({ category, name: name.trim(), time, calories: Number(calories) });
    setName('');
    setTime('');
    setCalories('');
  }

  const sorted = [...meals].sort((a, b) => a.time.localeCompare(b.time));

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-2xl font-semibold text-text">Günlük Beslenme Girişi</h1>
        <p className="mt-1 text-sm text-text-muted">Öğünlerini kaydet, kalori dengeni takip et.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
        <Card className="flex flex-col gap-3">
          {sorted.length === 0 && <p className="py-6 text-center text-sm text-text-muted">Henüz öğün eklenmedi</p>}
          {sorted.map((meal) => (
            <EntryRow
              key={meal.id}
              accent={mealCategoryColors[meal.category] ?? colors.teal}
              title={meal.name}
              meta={`${meal.category} · ${meal.time}`}
              value={`${meal.calories} kcal`}
              onRemove={() => onRemove(meal.id)}
            />
          ))}
        </Card>

        <Card as="form" onSubmit={handleSubmit} className="flex flex-col gap-4">
          <h2 className="font-display text-sm font-semibold text-text">Yeni Öğün Ekle</h2>
          <Field label="Kategori" htmlFor="meal-category">
            <select
              id="meal-category"
              className={fieldInputClass()}
              value={category}
              onChange={(e) => setCategory(e.target.value as MealCategory)}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Yemek Adı" htmlFor="meal-name">
            <input id="meal-name" className={fieldInputClass()} value={name} onChange={(e) => setName(e.target.value)} placeholder="ör. Izgara tavuk" />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Saat" htmlFor="meal-time">
              <input id="meal-time" type="time" className={fieldInputClass()} value={time} onChange={(e) => setTime(e.target.value)} />
            </Field>
            <Field label="Kalori" htmlFor="meal-calories">
              <input id="meal-calories" type="number" min={0} className={fieldInputClass()} value={calories} onChange={(e) => setCalories(e.target.value)} />
            </Field>
          </div>
          <PrimaryButton type="submit" accent={colors.teal}>
            Öğün Ekle
          </PrimaryButton>
        </Card>
      </div>
    </div>
  );
}
