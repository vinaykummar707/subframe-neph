import type { Role } from "./role";

export interface Profile {
  id: string;
  created_at: string;
  first_name: string;
  last_name: string;
  role_id: string;
  deleted: boolean;
  active: boolean;
  role: Role;
}

export interface CreateProfileInput {
  id?: string;
  created_at?: string;
  first_name: string;
  last_name: string;
  role_id: string;
}

export interface UpdateProfileInput {
  first_name?: string;
  last_name?: string;
  role_id?: string;
  deleted?: boolean;
  active?: boolean;
}