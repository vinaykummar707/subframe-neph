export interface Profile {
  id: string;
  created_at: string;
  first_name: string;
  last_name: string;
  role_id: string;
  deleted: boolean;
  active: boolean;
}

export interface CreateProfileInput {
  id?: string;
  created_at?: string;
  first_name: string;
  last_name: string;
  role_id: string;
  deleted?: boolean;
  active?: boolean;
}

export interface UpdateProfileInput {
  first_name?: string;
  last_name?: string;
  role_id?: string;
  deleted?: boolean;
  active?: boolean;
}