import React, { useState } from 'react';
import { useCreateMedicine } from '../hooks/useMedicine';

export default function MedicineForm() {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const createMutation = useCreateMedicine();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name) return;

    createMutation.mutate({ name, price: price ? Number(price) : undefined });
    setName('');
    setPrice('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Medicine</h2>
      <input
        type="text"
        placeholder="Medicine name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      <button type="submit" disabled={createMutation.isLoading}>
        Add
      </button>
      {createMutation.error && <p style={{ color: 'red' }}>Error adding medicine</p>}
    </form>
  );
}
