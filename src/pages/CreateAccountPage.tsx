import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useProfilesCrud } from "@/hooks/useProfilesCrud";
import { useAuthStore } from "@/store/authStore";
import { Alert } from "@/ui/components/Alert";
import { AuthLayout } from "@/ui/components/AuthLayout";
import { Button } from "@/ui/components/Button";
import { CreateAccountFields } from "@/ui/components/CreateAccountFields";
import { CreateAccountForm } from "@/ui/components/CreateAccountForm";
import { TextField } from "@/ui/components/TextField";
import { FeatherCheck } from "@subframe/core";
import { FeatherLock } from "@subframe/core";
import { FeatherMail } from "@subframe/core";
import { FeatherTextSize } from "@subframe/core";

type CreateAccountFormValues = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};

export const CreateAccountPage = () => {
  const navigate = useNavigate();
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
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateAccountFormValues>({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
    },
  });

  const clearErrors = React.useCallback(() => {
    clearAuthError();
    clearProfileError();
  }, [clearAuthError, clearProfileError]);

  const firstNameField = register("firstName", {
    required: "First name is required.",
    onChange: clearErrors,
  });

  const lastNameField = register("lastName", {
    required: "Last name is required.",
    onChange: clearErrors,
  });

  const emailField = register("email", {
    required: "Email is required.",
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: "Enter a valid email address.",
    },
    onChange: clearErrors,
  });

  const passwordField = register("password", {
    required: "Password is required.",
    minLength: {
      value: 6,
      message: "Password must be at least 6 characters.",
    },
    onChange: clearErrors,
  });

  const onSubmit = handleSubmit(async (values) => {
    clearErrors();

    const user = await signUpWithPassword({
      email: values.email,
      password: values.password,
    });

    await createProfile({
      id: user.id,
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      roleId: import.meta.env.VITE_ORGANIZATION_ADMIN_ROLE_ID,
    });

    navigate("/home", { replace: true });
  });

  const submissionError = authError ?? profileError;
  const isSubmitting = isAuthLoading || isProfilesLoading;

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
                firstNameField={
                  <TextField
                    className="h-auto grow shrink-0 basis-0"
                    disabled={isSubmitting}
                    error={Boolean(errors.firstName)}
                    variant="filled"
                    label="First Name"
                    helpText={errors.firstName?.message}
                    icon={<FeatherTextSize />}
                    iconRight={null}
                  >
                    <TextField.Input
                      placeholder="ex: John"
                      {...firstNameField}
                    />
                  </TextField>
                }
                lastNameField={
                  <TextField
                    className="h-auto grow shrink-0 basis-0"
                    disabled={isSubmitting}
                    error={Boolean(errors.lastName)}
                    variant="filled"
                    label="Last Name"
                    helpText={errors.lastName?.message}
                    icon={<FeatherTextSize />}
                    iconRight={null}
                  >
                    <TextField.Input placeholder="ex: Doe" {...lastNameField} />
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
                      {...emailField}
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
                      {...passwordField}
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
    ></AuthLayout>
  );
};
