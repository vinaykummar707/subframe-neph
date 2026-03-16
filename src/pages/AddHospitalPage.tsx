"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/ui/components/Button";
import { HospitalContactForm } from "@/ui/components/HospitalContactForm";
import { OnboardingLayout } from "@/ui/components/OnboardingLayout";
import { TextField } from "@/ui/components/TextField";
import { FeatherBuilding, FeatherCheck } from "@subframe/core";
import { FeatherLocate } from "@subframe/core";
import { FeatherMail } from "@subframe/core";
import { FeatherMapPin } from "@subframe/core";
import { FeatherPhone } from "@subframe/core";
import { FeatherTextSize } from "@subframe/core";

import { hospitalsCrud } from "@/hooks/useHospitalsCrud";
import { onboardingTrackerCrud } from "@/hooks/useOnboardingTrackerCrud";
import { userEnrollmentsCrud } from "@/hooks/useUserEnrollmentsCrud";
import { useAuthStore } from "@/store/authStore";
import { useNavigate, useParams } from "react-router-dom";
import { OrganizationSelection } from "@/ui/components/OrganizationSelection";
import { Select } from "@/ui/components/Select";
import type { Organization } from "@/types/organization";
import { organizationsCrud, useOrganizationsCrud } from "@/hooks/useOrganizationsCrud";

export const AddHospitalPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<{
    hospital_name: string;
    phone: string;
    email_address: string;
    address: string;
    pincode: string;
  }>();
  const [error, setError] = React.useState<string | null>(null);
  const user = useAuthStore((state) => state.user);
  const profile = useAuthStore((state) => state.profile);
  const onboardingTracker = useAuthStore((state) => state.onboardingTracker);
  const setAuthState = useAuthStore;
  const navigate = useNavigate();
    const [selectedOrganization, setSelectedOrganization] = React.useState<Organization | null>(null);
    const [organizations, setOrganizations] = React.useState<Organization[]>([]);
    


  const onSubmit = async (data: {
    hospital_name: string;
    phone: string;
    email_address: string;
    address: string;
    pincode: string;
  }) => {
    setError(null);
    try {
      if (!user || !profile || !onboardingTracker) {
        setError("Missing user, profile, or onboarding tracker.");
        return;
      }

      // 1. Create hospital
      const hospital = await hospitalsCrud.create({
        hospital_name: data.hospital_name,
        phone: data.phone,
        email_address: data.email_address,
        address: data.address,
        pincode: data.pincode,
        created_by: user.id,
        organization_id: selectedOrganization?.id ,
        deleted: false,
        active: true,
        latlng: "", // Add latlng if available
      });
      if (!hospital || !hospital.id) {
        throw new Error("Failed to create hospital.");
      }

      // 2. Update onboarding tracker
      await onboardingTrackerCrud.updateOne(
        {
          has_fully_onboarded: true,
          has_created_hospital: true,
        },
        { filters: [{ column: "id", value: onboardingTracker.id }] },
      );

      const enrollment = await userEnrollmentsCrud.getOne({
        filters: [
          { column: "profile_id", value: profile.id },
          { column: "organization_id", value: selectedOrganization?.id },
        ],
      });

      if (!enrollment) {
        throw new Error(
          "User enrollment not found for the profile and organization.",
        );
      }

      // 3. Create user enrollment
      await userEnrollmentsCrud.updateOne(
        {
          hospital_id: hospital.id,
        },
        { filters: [{ column: "id", value: enrollment.id }] },
      );

      // 4. Optionally, refresh auth store state
      if (setAuthState) {
        setAuthState.getState().initializeAuth();
      }

      // 5. Navigate to root
      navigate("/");
    } catch (err: any) {
      setError(err.message || "Failed to create hospital.");
    }
    };


    useEffect(() => {
        const fetchOrganizations = async () => {
          if (!profile) return;
            try {
                const data = await organizationsCrud.list({
                    filters: [{ column: "created_by", value: profile.id }],
                });
                if (data && data.length > 0) {
                    setSelectedOrganization(data[0]);
                    setOrganizations(data);
                }
            } catch (err) {
                console.error("Error fetching organizations:", err);
            }
        };
        fetchOrganizations();
    }, [profile]);
    

  return (
    <OnboardingLayout
      form={
        <HospitalContactForm
          organizationNameField={
            <TextField
              className="h-auto w-full flex-none"
              disabled={isSubmitting}
              error={!!errors.hospital_name || !!error}
              variant="filled"
              label="Hospital Name"
              helpText={error || errors.hospital_name?.message || ""}
              icon={<FeatherTextSize />}
              iconRight={null}
            >
              <TextField.Input
                placeholder=""
                {...register("hospital_name", {
                  required: "Hospital name is required",
                })}
              />
            </TextField>
          }
          phoneField={
            <TextField
              className="h-auto w-full flex-none"
              disabled={isSubmitting}
              error={!!errors.phone || !!error}
              variant="filled"
              label="Phone"
              helpText={error || errors.phone?.message || ""}
              icon={<FeatherPhone />}
              iconRight={null}
            >
              <TextField.Input
                type="number"
                placeholder="9999999999"
                {...register("phone", { required: "Phone is required" })}
              />
            </TextField>
          }
          emailField={
            <TextField
              className="h-auto w-full flex-none"
              disabled={isSubmitting}
              error={!!errors.email_address || !!error}
              variant="filled"
              label="Email"
              helpText={error || errors.email_address?.message || ""}
              icon={<FeatherMail />}
              iconRight={null}
            >
              <TextField.Input
                type="email"
                placeholder="Enter your email address"
                {...register("email_address", {
                  required: "Email is required",
                })}
              />
            </TextField>
          }
          addressField={
            <TextField
              className="h-auto w-full flex-none"
              disabled={isSubmitting}
              error={!!errors.address || !!error}
              variant="filled"
              label="Address"
              helpText={error || errors.address?.message || ""}
              icon={<FeatherMapPin />}
              iconRight={null}
            >
              <TextField.Input
                placeholder="Enter your full hospital Address"
                {...register("address", { required: "Address is required" })}
              />
            </TextField>
          }
          pincodeField={
            <TextField
              className="h-auto w-full flex-none"
              disabled={isSubmitting}
              error={!!errors.pincode || !!error}
              variant="filled"
              label="Pincode"
              helpText={error || errors.pincode?.message || ""}
              icon={<FeatherLocate />}
              iconRight={null}
            >
              <TextField.Input
                placeholder="Enter your pincode"
                {...register("pincode", { required: "Pincode is required" })}
              />
            </TextField>
          }
          organizationSelection={
            <OrganizationSelection
              selectField={
                <Select
                  className="h-auto w-full flex-none"
                  variant="filled"
                  label="Select Organization"
                  placeholder="Select"
                  helpText=""
                  icon={<FeatherBuilding />}
                  value={selectedOrganization?.id || ""}
                  onValueChange={(value: string) => {
                    const org = organizations.find((org) => org.id === value);
                    setSelectedOrganization(org || null);
                  }}
                >
                  
                  {
                    organizations.map((org) => (
                      <Select.Item key={org.id} value={org.id}>
                        {org.organization_name}
                      </Select.Item>
                    ))
                  }
                </Select>
              }
            />
          }
        />
      }
      submitButton={
        <Button
          className="h-10 w-full flex-none"
          size="large"
          icon={<FeatherCheck />}
          disabled={isSubmitting}
          onClick={handleSubmit(onSubmit)}
        >
          {isSubmitting ? "Creating..." : "Create Hospital"}
        </Button>
      }
      title="Add Hospital"
      subtitle="Enter your hospital details.You can add multiple hospitals or branches later in the app."
    />
  );
};
