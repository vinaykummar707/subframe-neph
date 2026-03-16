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
