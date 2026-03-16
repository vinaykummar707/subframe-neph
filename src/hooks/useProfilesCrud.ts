import { createSupabaseCrud, useSupabaseCrud } from "@/hooks/useSupabaseCrud";

export type {
  CreateProfileInput,
  Profile,
  UpdateProfileInput,
} from "@/types/database";

export const profilesCrud = createSupabaseCrud("profiles");

export function useProfilesCrud() {
  return useSupabaseCrud("profiles");
}
