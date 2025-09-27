import React from 'react';
import { useMedicineList } from './hooks/useMedicine';
import MedicinePage from './pages/MedicinePage';

export default function App() {
  const { data, isLoading, error } = useMedicineList();

  if (isLoading) return <p>Loading medicines...</p>;
  if (error) return <p>Error fetching medicines</p>;

  return (
    <div>
      <h1>Medicines</h1>
      <MedicinePage/>
    </div>
  );
}
