import type { User } from '../types';
import { calculateBMI } from '../lib/calculations';
import { Card } from '../components/ui/Card';
import { Field, fieldInputClass } from '../components/ui/Field';
import { colors } from '../theme/tokens';

interface ProfileScreenProps {
  user: User;
  onUpdate: (patch: Partial<User>) => void;
}

function bmiCategory(bmi: number): { label: string; color: string } {
  if (bmi < 18.5) return { label: 'Zayıf', color: colors.teal };
  if (bmi < 25) return { label: 'Normal', color: colors.teal };
  if (bmi < 30) return { label: 'Fazla Kilolu', color: colors.amber };
  return { label: 'Obez', color: colors.pulse };
}

export function ProfileScreen({ user, onUpdate }: ProfileScreenProps) {
  const bmi = calculateBMI(user);
  const category = bmiCategory(bmi);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-2xl font-semibold text-text">Kullanıcı Bilgileri</h1>
        <p className="mt-1 text-sm text-text-muted">Profil bilgilerini güncelle, vücut kitle indeksini takip et.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        <Card className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Ad Soyad" htmlFor="name">
            <input
              id="name"
              className={fieldInputClass()}
              value={user.name}
              onChange={(e) => onUpdate({ name: e.target.value })}
            />
          </Field>
          <Field label="Yaş" htmlFor="age">
            <input
              id="age"
              type="number"
              min={0}
              className={fieldInputClass()}
              value={user.age}
              onChange={(e) => onUpdate({ age: Number(e.target.value) })}
            />
          </Field>
          <Field label="Boy (cm)" htmlFor="height">
            <input
              id="height"
              type="number"
              min={0}
              className={fieldInputClass()}
              value={user.height}
              onChange={(e) => onUpdate({ height: Number(e.target.value) })}
            />
          </Field>
          <Field label="Kilo (kg)" htmlFor="weight">
            <input
              id="weight"
              type="number"
              min={0}
              className={fieldInputClass()}
              value={user.weight}
              onChange={(e) => onUpdate({ weight: Number(e.target.value) })}
            />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Sağlık Durumu / Notlar" htmlFor="health">
              <textarea
                id="health"
                rows={3}
                className={fieldInputClass('resize-none')}
                value={user.health}
                onChange={(e) => onUpdate({ health: e.target.value })}
              />
            </Field>
          </div>
        </Card>

        <Card className="flex flex-col items-center justify-center gap-2 text-center">
          <span className="text-xs font-medium tracking-wide text-text-muted uppercase">Vücut Kitle İndeksi</span>
          <span className="font-mono text-4xl font-semibold text-text">{bmi.toFixed(1)}</span>
          <span
            className="rounded-full px-3 py-1 text-xs font-semibold text-bg"
            style={{ backgroundColor: category.color }}
          >
            {category.label}
          </span>
        </Card>
      </div>
    </div>
  );
}
