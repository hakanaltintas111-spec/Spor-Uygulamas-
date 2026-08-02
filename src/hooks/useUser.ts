import { useState } from 'react';
import { initialUser } from '../data/dummyData';
import type { User } from '../types';

export function useUser() {
  const [user, setUser] = useState<User>(initialUser);

  function updateUser(patch: Partial<User>) {
    setUser((current) => ({ ...current, ...patch }));
  }

  return { user, updateUser };
}
