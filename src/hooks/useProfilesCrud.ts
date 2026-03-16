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

// In useProfilesCrud.ts
export async function getProfileWithRelations(userId: string) {
  return profilesCrud.getOne({
    filters: [{ column: "id", value: userId }],
    columns: `
      *,
      role: roles!inner(*)
    `,
  });
}
