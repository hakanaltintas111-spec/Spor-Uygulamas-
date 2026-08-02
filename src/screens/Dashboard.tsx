import type { Activity, Meal, Supplement } from '../types';
import {
  netCalories,
  totalBurnedCalories,
  totalNutritionCalories,
  totalSupplementCalories,
  groupSumByKey,
} from '../lib/calculations';
import { StatCard } from '../components/ui/StatCard';
import { NabizPie } from '../components/charts/NabizPie';
import { PulseLine } from '../components/ui/PulseLine';
import { NutritionIcon, SupplementIcon, FlameIcon, BalanceIcon } from '../components/ui/icons';
import { colors, mealCategoryColors, supplementTypeColors, activityTypeColors } from '../theme/tokens';

interface DashboardProps {
  meals: Meal[];
  supplements: Supplement[];
  activities: Activity[];
}

export function Dashboard({ meals, supplements, activities }: DashboardProps) {
  const nutritionTotal = totalNutritionCalories(meals);
  const supplementTotal = totalSupplementCalories(supplements);
  const burnedTotal = totalBurnedCalories(activities);
  const net = netCalories(meals, supplements, activities);

  const nutritionByCategory = groupSumByKey(meals, (m) => m.category, (m) => m.calories);
  const supplementByType = groupSumByKey(supplements, (s) => s.type, (s) => s.calories);
  const burnedByType = groupSumByKey(activities, (a) => a.type, (a) => a.calories);
  const durationByType = groupSumByKey(activities, (a) => a.type, (a) => a.duration);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 border-b border-border pb-6">
        <div className="flex items-baseline gap-3">
          <span className="font-display text-3xl font-bold tracking-tight text-text">NABIZ</span>
          <span className="text-sm text-text-muted">Performans Paneli</span>
        </div>
        <PulseLine />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Alınan Besin Kalorisi" value={nutritionTotal} accent={colors.teal} icon={<NutritionIcon size={16} />} />
        <StatCard label="Supplement Kalorisi" value={supplementTotal} accent={colors.amber} icon={<SupplementIcon size={16} />} />
        <StatCard label="Harcanan Kalori" value={burnedTotal} accent={colors.pulse} icon={<FlameIcon size={16} />} />
        <StatCard label="Net Kalori Dengesi" value={net} accent={colors.violet} icon={<BalanceIcon size={16} />} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <NabizPie
          title="Alınan Besin Kalorisi (Öğün Kategorisi)"
          data={Object.entries(nutritionByCategory).map(([name, value]) => ({
            name,
            value,
            color: mealCategoryColors[name] ?? colors.teal,
          }))}
        />
        <NabizPie
          title="Alınan Supplement Kalorisi (Tür)"
          data={Object.entries(supplementByType).map(([name, value]) => ({
            name,
            value,
            color: supplementTypeColors[name] ?? colors.amber,
          }))}
        />
        <NabizPie
          title="Harcanan Kalori (Aktivite Türü)"
          data={Object.entries(burnedByType).map(([name, value]) => ({
            name,
            value,
            color: activityTypeColors[name] ?? colors.violet,
          }))}
        />
        <NabizPie
          title="Günlük Aktivite Dağılımı (Süre)"
          unit="dk"
          data={Object.entries(durationByType).map(([name, value]) => ({
            name,
            value,
            color: activityTypeColors[name] ?? colors.violet,
          }))}
        />
      </div>
    </div>
  );
}
