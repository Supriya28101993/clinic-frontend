import React from 'react';
import { useMedicineList, useDeleteMedicine } from '../hooks/useMedicine';

export default function MedicineList() {
  const { data: medicines, isLoading, error } = useMedicineList();
  const deleteMutation = useDeleteMedicine();

  if (isLoading) return <p>Loading medicines...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <h2>Medicine List</h2>
      <ul>
        {medicines?.map((med) => (
          <li key={med.id}>
            {med.name} — {med.price}
            <button
              onClick={() => deleteMutation.mutate(med.id)}
              disabled={deleteMutation.isLoading}
              style={{ marginLeft: '10px' }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
