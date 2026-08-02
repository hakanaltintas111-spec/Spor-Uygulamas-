import { useState } from 'react';
import { initialActivities } from '../data/dummyData';
import type { Activity } from '../types';

export function useActivities() {
  const [activities, setActivities] = useState<Activity[]>(initialActivities);

  function addActivity(entry: Omit<Activity, 'id'>) {
    setActivities((current) => [...current, { ...entry, id: crypto.randomUUID() }]);
  }

  function removeActivity(id: string) {
    setActivities((current) => current.filter((activity) => activity.id !== id));
  }

  return { activities, addActivity, removeActivity };
}
