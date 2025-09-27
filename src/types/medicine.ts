// src/types/medicine.ts

export interface Medicine {
    id: number;
    name: string;
    description?: string;
    price?: number;
    // Add/adjust fields according to your backend Medicine entity
  }
  
  export interface MedicineCreateDTO {
    name: string;
    description?: string;
    price?: number;
  }
  
  export interface MedicineUpdateDTO {
    name?: string;
    description?: string;
    price?: number;
  }
  