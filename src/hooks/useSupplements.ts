import { useState } from 'react';
import { initialSupplements } from '../data/dummyData';
import type { Supplement } from '../types';

export function useSupplements() {
  const [supplements, setSupplements] = useState<Supplement[]>(initialSupplements);

  function addSupplement(entry: Omit<Supplement, 'id'>) {
    setSupplements((current) => [...current, { ...entry, id: crypto.randomUUID() }]);
  }

  function removeSupplement(id: string) {
    setSupplements((current) => current.filter((supplement) => supplement.id !== id));
  }

  return { supplements, addSupplement, removeSupplement };
}
