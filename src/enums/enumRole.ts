// enumRole.ts
export const Role = {
  ORGANIZATION_OWNER: "organization_admin",
  HOSPITAL_ADMIN: "hospital_admin",
  DOCTOR: "doctor",
  NURSE: "nurse",
  STAFF: "staff",
  PATIENT: "patient",
  OTHER: "other",
} as const;

export type Role = typeof Role[keyof typeof Role];