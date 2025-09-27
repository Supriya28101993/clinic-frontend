import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getAllMedicines,
  createMedicine,
  updateMedicine,
  deleteMedicine,
} from '../services/medicineApi';

export function useMedicineList() {
  return useQuery(['medicines'], getAllMedicines);
}

export function useCreateMedicine() {
  const queryClient = useQueryClient();
  return useMutation(createMedicine, {
    onSuccess: () => queryClient.invalidateQueries(['medicines']),
  });
}

export function useUpdateMedicine() {
  const queryClient = useQueryClient();
  return useMutation(({ id, medicine }) => updateMedicine(id, medicine), {
    onSuccess: () => queryClient.invalidateQueries(['medicines']),
  });
}

export function useDeleteMedicine() {
  const queryClient = useQueryClient();
  return useMutation(deleteMedicine, {
    onSuccess: () => queryClient.invalidateQueries(['medicines']),
  });
}
