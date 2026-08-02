import { useState } from 'react';
import { useUser } from './hooks/useUser';
import { useMeals } from './hooks/useMeals';
import { useSupplements } from './hooks/useSupplements';
import { useActivities } from './hooks/useActivities';
import { NavItem } from './components/ui/NavItem';
import { DashboardIcon, UserIcon, NutritionIcon, SupplementIcon, ActivityIcon } from './components/ui/icons';
import { ProfileScreen } from './screens/ProfileScreen';
import { NutritionScreen } from './screens/NutritionScreen';
import { SupplementScreen } from './screens/SupplementScreen';
import { ActivityScreen } from './screens/ActivityScreen';
import { Dashboard } from './screens/Dashboard';

const SCREENS = [
  { key: 'dashboard', label: 'Dashboard', icon: <DashboardIcon /> },
  { key: 'profile', label: 'Kullanıcı Bilgileri', icon: <UserIcon /> },
  { key: 'nutrition', label: 'Beslenme', icon: <NutritionIcon /> },
  { key: 'supplement', label: 'Supplement', icon: <SupplementIcon /> },
  { key: 'activity', label: 'Aktivite', icon: <ActivityIcon /> },
] as const;

type ScreenKey = (typeof SCREENS)[number]['key'];

function App() {
  const [screen, setScreen] = useState<ScreenKey>('dashboard');
  const { user, updateUser } = useUser();
  const { meals, addMeal, removeMeal } = useMeals();
  const { supplements, addSupplement, removeSupplement } = useSupplements();
  const { activities, addActivity, removeActivity } = useActivities();

  return (
    <div className="flex min-h-screen bg-bg">
      <nav className="fixed inset-x-0 bottom-0 z-10 flex justify-around border-t border-border bg-surface p-2 shadow-lg shadow-black/40 md:sticky md:top-0 md:h-screen md:w-56 md:flex-col md:justify-start md:gap-1 md:border-t-0 md:border-r md:p-4 md:shadow-none">
        <div className="mb-4 hidden items-center gap-2 px-1 md:flex">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pulse opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-pulse" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-text">NABIZ</span>
        </div>
        {SCREENS.map((s) => (
          <NavItem key={s.key} icon={s.icon} label={s.label} active={screen === s.key} onClick={() => setScreen(s.key)} />
        ))}
      </nav>

      <main className="min-w-0 flex-1 px-4 pt-6 pb-24 md:px-8 md:pb-8">
        <div className="mx-auto w-full max-w-6xl">
          {screen === 'dashboard' && <Dashboard meals={meals} supplements={supplements} activities={activities} />}
          {screen === 'profile' && <ProfileScreen user={user} onUpdate={updateUser} />}
          {screen === 'nutrition' && <NutritionScreen meals={meals} onAdd={addMeal} onRemove={removeMeal} />}
          {screen === 'supplement' && (
            <SupplementScreen supplements={supplements} onAdd={addSupplement} onRemove={removeSupplement} />
          )}
          {screen === 'activity' && (
            <ActivityScreen activities={activities} onAdd={addActivity} onRemove={removeActivity} />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
