// src/hooks/useOrganizationsCrud.ts
import { createSupabaseCrud, useSupabaseCrud } from "@/hooks/useSupabaseCrud";

export type {
  Organization,
  CreateOrganizationInput,
  UpdateOrganizationInput,
} from "@/types/organization";

export const organizationsCrud = createSupabaseCrud("organizations");

export function useOrganizationsCrud() {
  return useSupabaseCrud("organizations");
}
