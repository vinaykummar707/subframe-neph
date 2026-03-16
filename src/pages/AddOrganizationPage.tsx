import React from "react";
import { AddOrganizationForm } from "@/ui/components/AddOrganizationForm";
import { Button } from "@/ui/components/Button";
import { OnboardingLayout } from "@/ui/components/OnboardingLayout";
import { TextField } from "@/ui/components/TextField";
import { FeatherCheck } from "@subframe/core";
import { FeatherTextSize } from "@subframe/core";

import { organizationsCrud } from "@/hooks/useOrganizationsCrud";
import { profilesCrud } from "@/hooks/useProfilesCrud";
import { onboardingTrackerCrud } from "@/hooks/useOnboardingTrackerCrud";
import { useAuthStore } from "@/store/authStore";
import { useNavigate } from "react-router-dom";
import { userEnrollmentsCrud } from "@/hooks/useUserEnrollmentsCrud";

export const AddOrganizationPage = () => {
  const [organizationName, setOrganizationName] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const user = useAuthStore((state) => state.user);
  const profile = useAuthStore((state) => state.profile);
  const onboardingTracker = useAuthStore((state) => state.onboardingTracker);
  const setAuthState = useAuthStore;
  const navigate = useNavigate();

  const handleCreateOrganization = async () => {
    setLoading(true);
    setError(null);
    try {
      if (!user || !profile || !onboardingTracker) {
        setError("Missing user, profile, or onboarding tracker.");
        setLoading(false);
        return;
      }

      // 1. Create organization
      const organization = await organizationsCrud.create({
        organization_name: organizationName,
        created_by: user.id,
      });
      if (!organization || !organization.id) {
        throw new Error("Failed to create organization.");
      }

      // 2. create user enrollment for the organization
      await userEnrollmentsCrud.create({
        profile_id: profile.id,
        organization_id: organization.id,
        role_id: profile.role_id,
        activated_by: user.id,
        active: true,
      });

      // 3. Update onboarding tracker with organization_id and has_created_organization
      await onboardingTrackerCrud.updateOne(
        {
          organization_id: organization.id,
          has_created_organization: true,
        },
        { filters: [{ column: "id", value: onboardingTracker.id }] },
      );

      // Optionally, refresh auth store state
      if (setAuthState) {
        setAuthState.getState().initializeAuth();
      }

      navigate("/");

      // Redirect or show success (implement as needed)
      // window.location.href = "/create-hospital";
      
      
    } catch (err: any) {
      setError(err.message || "Failed to create organization.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <OnboardingLayout
      form={
        <AddOrganizationForm
          organizationNameField={
            <TextField
              className="h-auto w-full flex-none"
              disabled={loading}
              error={!!error}
              variant="filled"
              label="Organization Name"
              helpText={error || ""}
              icon={<FeatherTextSize />}
              iconRight={null}
            >
              <TextField.Input
                placeholder="ex: Doe"
                value={organizationName}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                  setOrganizationName(event.target.value)
                }
              />
            </TextField>
          }
        />
      }
      submitButton={
        <Button
          className="h-10 w-full flex-none"
          size="large"
          icon={<FeatherCheck />}
          disabled={loading || !organizationName}
          onClick={handleCreateOrganization}
        >
          {loading ? "Creating..." : "Create Organization"}
        </Button>
      }
      title="Add Organization"
      subtitle="Enter your organization details.All the hospitals you add will be under this organization."
    />
  );
};
