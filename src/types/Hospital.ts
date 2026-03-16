export interface Hospital {
  id: string;
  created_at: string;
  created_by: string;
  hospital_name: string;
  phone: string;
  email_address: string;
  deleted: boolean;
  active: boolean;
  organization_id: string;
  pincode: string;
  address: string;
  latlng: string;
}

export interface CreateHospitalInput {
  id?: string;
  created_by: string;
  hospital_name: string;
  phone: string;
  email_address: string;
  deleted?: boolean;
  active?: boolean;
  organization_id: string;
  pincode: string;
  address: string;
  latlng: string;
}

export interface UpdateHospitalInput {
  hospital_name?: string;
  phone?: string;
  email_address?: string;
  deleted?: boolean;
  active?: boolean;
  organization_id?: string;
  pincode?: string;
  address?: string;
  latlng?: string;
}
