import React from 'react';
import MedicineForm from './MedicineForm';
import MedicineList from './MedicineList';

export default function MedicinePage() {
  return (
    <div>
      <h1>Medicines Management</h1>
      <MedicineForm />
      <hr />
      <MedicineList />
    </div>
  );
}
