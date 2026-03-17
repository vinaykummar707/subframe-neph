import { createSupabaseCrud, useSupabaseCrud } from "@/hooks/useSupabaseCrud";

export type {
  UserEnrollment,
  CreateUserEnrollmentInput,
  UpdateUserEnrollmentInput,
} from "@/types/UserEnrollment";

export const userEnrollmentsCrud = createSupabaseCrud("user_enrollments");

export function useUserEnrollmentsCrud() {
  return useSupabaseCrud("user_enrollments");
}

// function to get user enrollments with related organization and hospital, role data
export async function getUserEnrollmentsWithRelations(profileId: string) {
  return userEnrollmentsCrud.list({
    filters: [{ column: "profile_id", value: profileId }],
    columns: `
      *,
      organization: organizations!inner(id),
      hospital: hospitals!inner(id),
      role: roles!inner(id,role_name)
    `,
  });
}
