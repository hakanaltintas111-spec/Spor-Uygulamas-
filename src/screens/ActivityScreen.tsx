import { useState } from 'react';
import type { Activity, ActivityType } from '../types';
import { Card } from '../components/ui/Card';
import { Field, fieldInputClass } from '../components/ui/Field';
import { PrimaryButton } from '../components/ui/PrimaryButton';
import { EntryRow } from '../components/ui/EntryRow';
import { activityTypeColors, colors } from '../theme/tokens';

const TYPES: ActivityType[] = ['Ağırlık Antrenmanı', 'Koşu', 'Kardiyo', 'Esneme'];

interface ActivityScreenProps {
  activities: Activity[];
  onAdd: (entry: Omit<Activity, 'id'>) => void;
  onRemove: (id: string) => void;
}

export function ActivityScreen({ activities, onAdd, onRemove }: ActivityScreenProps) {
  const [type, setType] = useState<ActivityType>('Ağırlık Antrenmanı');
  const [duration, setDuration] = useState('');
  const [calories, setCalories] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!duration || !calories) return;
    onAdd({ type, duration: Number(duration), calories: Number(calories) });
    setDuration('');
    setCalories('');
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-2xl font-semibold text-text">Spor Aktivitesi Girişi</h1>
        <p className="mt-1 text-sm text-text-muted">Antrenmanlarını kaydet, harcadığın kaloriyi gör.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
        <Card className="flex flex-col gap-3">
          {activities.length === 0 && <p className="py-6 text-center text-sm text-text-muted">Henüz aktivite eklenmedi</p>}
          {activities.map((a) => (
            <EntryRow
              key={a.id}
              accent={activityTypeColors[a.type] ?? colors.violet}
              title={a.type}
              meta={`${a.duration} dk`}
              value={`${a.calories} kcal`}
              onRemove={() => onRemove(a.id)}
            />
          ))}
        </Card>

        <Card as="form" onSubmit={handleSubmit} className="flex flex-col gap-4">
          <h2 className="font-display text-sm font-semibold text-text">Yeni Aktivite Ekle</h2>
          <Field label="Tür" htmlFor="act-type">
            <select id="act-type" className={fieldInputClass()} value={type} onChange={(e) => setType(e.target.value as ActivityType)}>
              {TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Süre (dk)" htmlFor="act-duration">
              <input id="act-duration" type="number" min={0} className={fieldInputClass()} value={duration} onChange={(e) => setDuration(e.target.value)} />
            </Field>
            <Field label="Harcanan Kalori" htmlFor="act-calories">
              <input id="act-calories" type="number" min={0} className={fieldInputClass()} value={calories} onChange={(e) => setCalories(e.target.value)} />
            </Field>
          </div>
          <PrimaryButton type="submit" accent={colors.violet}>
            Aktivite Ekle
          </PrimaryButton>
        </Card>
      </div>
    </div>
  );
}
