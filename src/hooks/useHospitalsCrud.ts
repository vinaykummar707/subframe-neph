import { createSupabaseCrud, useSupabaseCrud } from "@/hooks/useSupabaseCrud";

export type {
  Hospital,
  CreateHospitalInput,
  UpdateHospitalInput,
} from "@/types/Hospital";

export const hospitalsCrud = createSupabaseCrud("hospitals");

export function useHospitalsCrud() {
  return useSupabaseCrud("hospitals");
}
