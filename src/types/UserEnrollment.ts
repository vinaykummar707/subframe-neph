export interface UserEnrollment {
  id: string;
  created_at: string;
  profile_id: string;
  organization_id: string;
  hospital_id: string;
  active: boolean;
  deactivated_at: string | null;
  deactivated_by: string | null;
  activated_by: string | null;
  role_id: string;
}

export interface CreateUserEnrollmentInput {
  id?: string;
  profile_id: string;
  organization_id: string;
  hospital_id?: string;
  active?: boolean;
  deactivated_at?: string | null;
  deactivated_by?: string | null;
  activated_by?: string | null;
  role_id: string;
}

export interface UpdateUserEnrollmentInput {
  profile_id?: string;
  organization_id?: string;
  hospital_id?: string;
  active?: boolean;
  deactivated_at?: string | null;
  deactivated_by?: string | null;
  activated_by?: string | null;
  role_id?: string;
}
