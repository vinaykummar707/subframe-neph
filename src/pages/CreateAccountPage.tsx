import React, { useCallback } from "react";
import { useForm } from "react-hook-form";
import { useProfilesCrud } from "@/hooks/useProfilesCrud";
import { useAuthStore } from "@/store/authStore";
import { Alert } from "@/ui/components/Alert";
import { AuthLayout } from "@/ui/components/AuthLayout";
import { Button } from "@/ui/components/Button";
import { CreateAccountFields } from "@/ui/components/CreateAccountFields";
import { CreateAccountForm } from "@/ui/components/CreateAccountForm";
import { TextField } from "@/ui/components/TextField";
import {
  FeatherCheck,
  FeatherLock,
  FeatherMail,
  FeatherTextSize,
} from "@subframe/core";
import { useOnboardingTrackerCrud } from "@/hooks/useOnboardingTrackerCrud";

type CreateAccountFormValues = {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
};

export const CreateAccountPage = () => {
  const signUpWithPassword = useAuthStore((state) => state.signUpWithPassword);
  const clearAuthError = useAuthStore((state) => state.clearError);
  const authError = useAuthStore((state) => state.error);
  const isAuthLoading = useAuthStore((state) => state.isLoading);
  const {
    create: createProfile,
    clearError: clearProfileError,
    error: profileError,
    isLoading: isProfilesLoading,
  } = useProfilesCrud();

  const {
    create: createOnboardingTracker,
    clearError: clearOnboardingTrackerError,
    error: onboardingTrackerError,
    isLoading: isOnboardingTrackerLoading,
  } = useOnboardingTrackerCrud();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateAccountFormValues>({
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      password: "",
    },
  });

  const clearErrors = useCallback(() => {
    clearAuthError();
    clearProfileError();
    clearOnboardingTrackerError();
  }, [clearAuthError, clearProfileError, clearOnboardingTrackerError]);

  const onSubmit = handleSubmit(async (values) => {
    clearErrors();

    const user = await signUpWithPassword({
      email: values.email,
      password: values.password,
    });

    if (!user) return;

    const profile = await createProfile({
      id: user.id,
      first_name: values.first_name.trim(),
      last_name: values.last_name.trim(),
      role_id: import.meta.env.VITE_ORGANIZATION_ADMIN_ROLE_ID,
    });

    const onBoardingTracker = await createOnboardingTracker({
      created_by: user.id,
    });

    console.log({ user, profile, onBoardingTracker });
  });

  const submissionError = authError ?? profileError ?? onboardingTrackerError;
  const isSubmitting =
    isAuthLoading || isProfilesLoading || isOnboardingTrackerLoading;

  return (
    <AuthLayout
      form={
        <form onSubmit={onSubmit}>
          <CreateAccountForm
            logo="https://res.cloudinary.com/subframe/image/upload/v1711417511/shared/t4qorgih4yjwudzjfkxq.png"
            title="Create Account"
            subtitle="You will be using this account as an organization administrator."
            formFields={
              <CreateAccountFields
                first_nameField={
                  <TextField
                    className="h-auto grow shrink-0 basis-0"
                    disabled={isSubmitting}
                    error={Boolean(errors.first_name)}
                    variant="filled"
                    label="First Name"
                    helpText={errors.first_name?.message}
                    icon={<FeatherTextSize />}
                    iconRight={null}
                  >
                    <TextField.Input
                      placeholder="ex: John"
                      {...register("first_name", {
                        required: "First name is required.",
                        onChange: clearErrors,
                      })}
                    />
                  </TextField>
                }
                last_nameField={
                  <TextField
                    className="h-auto grow shrink-0 basis-0"
                    disabled={isSubmitting}
                    error={Boolean(errors.last_name)}
                    variant="filled"
                    label="Last Name"
                    helpText={errors.last_name?.message}
                    icon={<FeatherTextSize />}
                    iconRight={null}
                  >
                    <TextField.Input
                      placeholder="ex: Doe"
                      {...register("last_name", {
                        required: "Last name is required.",
                        onChange: clearErrors,
                      })}
                    />
                  </TextField>
                }
                emailField={
                  <TextField
                    className="h-auto w-full flex-none"
                    disabled={isSubmitting}
                    error={Boolean(errors.email)}
                    variant="filled"
                    label="Email"
                    helpText={errors.email?.message}
                    icon={<FeatherMail />}
                    iconRight={null}
                  >
                    <TextField.Input
                      type="email"
                      placeholder="Enter your email address"
                      {...register("email", {
                        required: "Email is required.",
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: "Enter a valid email address.",
                        },
                        onChange: clearErrors,
                      })}
                    />
                  </TextField>
                }
                passwordField={
                  <TextField
                    className="h-auto w-full flex-none"
                    disabled={isSubmitting}
                    error={Boolean(errors.password)}
                    variant="filled"
                    label="Password"
                    helpText={
                      errors.password?.message ??
                      "Must be at least 6 characters"
                    }
                    icon={<FeatherLock />}
                    iconRight={null}
                  >
                    <TextField.Input
                      type="password"
                      placeholder="Create a password"
                      {...register("password", {
                        required: "Password is required.",
                        minLength: {
                          value: 6,
                          message: "Password must be at least 6 characters.",
                        },
                        onChange: clearErrors,
                      })}
                    />
                  </TextField>
                }
              />
            }
            submitButton={
              <Button
                className="h-10 w-full flex-none"
                disabled={isSubmitting}
                variant="brand-primary"
                size="large"
                icon={<FeatherCheck />}
                loading={isSubmitting}
                type="submit"
              >
                Create Account
              </Button>
            }
          />
          {submissionError ? (
            <Alert
              variant="error"
              className="mt-4 w-full"
              title="Unable to create account"
              description={submissionError}
            />
          ) : null}
        </form>
      }
    />
  );
};
