import { useState } from 'react';
import type { Supplement, SupplementType } from '../types';
import { Card } from '../components/ui/Card';
import { Field, fieldInputClass } from '../components/ui/Field';
import { PrimaryButton } from '../components/ui/PrimaryButton';
import { EntryRow } from '../components/ui/EntryRow';
import { supplementTypeColors, colors } from '../theme/tokens';

const TYPES: SupplementType[] = ['Whey Protein', 'Kreatin', 'Karbonhidrat Tozu', 'BCAA / EAA'];

interface SupplementScreenProps {
  supplements: Supplement[];
  onAdd: (entry: Omit<Supplement, 'id'>) => void;
  onRemove: (id: string) => void;
}

export function SupplementScreen({ supplements, onAdd, onRemove }: SupplementScreenProps) {
  const [type, setType] = useState<SupplementType>('Whey Protein');
  const [amount, setAmount] = useState('');
  const [time, setTime] = useState('');
  const [calories, setCalories] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!amount.trim() || !time) return;
    onAdd({ type, amount: amount.trim(), time, calories: Number(calories || 0) });
    setAmount('');
    setTime('');
    setCalories('');
  }

  const sorted = [...supplements].sort((a, b) => a.time.localeCompare(b.time));

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-2xl font-semibold text-text">Supplement Girişi</h1>
        <p className="mt-1 text-sm text-text-muted">Kreatin, protein tozu ve diğer takviyelerini kaydet.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
        <Card className="flex flex-col gap-3">
          {sorted.length === 0 && <p className="py-6 text-center text-sm text-text-muted">Henüz supplement eklenmedi</p>}
          {sorted.map((s) => (
            <EntryRow
              key={s.id}
              accent={supplementTypeColors[s.type] ?? colors.amber}
              title={s.type}
              meta={`${s.amount} · ${s.time}`}
              value={`${s.calories} kcal`}
              onRemove={() => onRemove(s.id)}
            />
          ))}
        </Card>

        <Card as="form" onSubmit={handleSubmit} className="flex flex-col gap-4">
          <h2 className="font-display text-sm font-semibold text-text">Yeni Supplement Ekle</h2>
          <Field label="Tür" htmlFor="supp-type">
            <select id="supp-type" className={fieldInputClass()} value={type} onChange={(e) => setType(e.target.value as SupplementType)}>
              {TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Miktar" htmlFor="supp-amount">
              <input id="supp-amount" className={fieldInputClass()} value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="ör. 30 g" />
            </Field>
            <Field label="Saat" htmlFor="supp-time">
              <input id="supp-time" type="time" className={fieldInputClass()} value={time} onChange={(e) => setTime(e.target.value)} />
            </Field>
          </div>
          <Field label="Kalori" htmlFor="supp-calories">
            <input id="supp-calories" type="number" min={0} className={fieldInputClass()} value={calories} onChange={(e) => setCalories(e.target.value)} placeholder="ör. 0" />
          </Field>
          <PrimaryButton type="submit" accent={colors.amber}>
            Supplement Ekle
          </PrimaryButton>
        </Card>
      </div>
    </div>
  );
}
