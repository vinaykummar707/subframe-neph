export interface OnboardingTracker {
  id: string
  created_at: string
  created_by: string
  organization_id: string | null
  deleted: boolean
  has_created_organization: boolean
  has_fully_onboarded: boolean
  has_created_hospital: boolean
  has_added_hospital_admin: boolean
}

export interface CreateOnboardingTrackerInput {
  id?: string
  created_at?: string
  created_by: string
  organization_id?: string | null
  deleted?: boolean
  has_created_organization?: boolean
  has_fully_onboarded?: boolean
  has_created_hospital?: boolean
  has_added_hospital_admin?: boolean
}

export interface UpdateOnboardingTrackerInput {
  organization_id?: string | null
  deleted?: boolean
  has_created_organization?: boolean
  has_fully_onboarded?: boolean
  has_created_hospital?: boolean
  has_added_hospital_admin?: boolean
}