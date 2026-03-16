import type {
  CreateOnboardingTrackerInput,
  OnboardingTracker,
  UpdateOnboardingTrackerInput,
} from "./OnboardingTracker";
import type {
  CreateOrganizationInput,
  Organization,
  UpdateOrganizationInput,
} from "./organization";
import type {
  Profile,
  CreateProfileInput,
  UpdateProfileInput,
} from "./Profile";
import type {
  UserEnrollment,
  CreateUserEnrollmentInput,
  UpdateUserEnrollmentInput,
} from "./UserEnrollment";
import type { Hospital, CreateHospitalInput, UpdateHospitalInput } from "./Hospital";

type TableDefinition<Row, Insert, Update> = {
  Row: Row;
  Insert: Insert;
  Update: Update;
  Relationships: [];
};

export interface Database {
  public: {
    Tables: {
      profiles: TableDefinition<
        Profile,
        CreateProfileInput,
        UpdateProfileInput
      >;
      organizations: TableDefinition<
        Organization,
        CreateOrganizationInput,
        UpdateOrganizationInput
      >;
      onboarding_tracker: TableDefinition<
        OnboardingTracker,
        CreateOnboardingTrackerInput,
        UpdateOnboardingTrackerInput
      >;
      user_enrollments: TableDefinition<
        UserEnrollment,
        CreateUserEnrollmentInput,
        UpdateUserEnrollmentInput
      >;
      hospitals: TableDefinition<
        Hospital,
        CreateHospitalInput,
        UpdateHospitalInput
      >;
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}

export type TableName = keyof Database["public"]["Tables"];

export type TableRow<TTable extends TableName> =
  Database["public"]["Tables"][TTable]["Row"];

export type TableInsert<TTable extends TableName> =
  Database["public"]["Tables"][TTable]["Insert"];

export type TableUpdate<TTable extends TableName> =
  Database["public"]["Tables"][TTable]["Update"];

