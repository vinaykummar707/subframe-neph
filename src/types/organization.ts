export interface Organization {
  id: string
  created_at: string
  organization_name: string
  created_by: string
  deleted: boolean
  active: boolean
}

export interface CreateOrganizationInput {
  id?: string
  organization_name: string
  created_by: string
}

export interface UpdateOrganizationInput {
  organization_name?: string
  created_by?: string
  deleted?: boolean
  active?: boolean
}