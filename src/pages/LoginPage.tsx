import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import {
  Alert,
  AuthLayout,
  Button,
  HeroSection,
  LoginFields,
  LoginForm,
  TextField,
} from "@/ui";
import { RootPageLayout } from "@/ui/layouts/RootPageLayout";
import { useAuthStore } from "@/store/authStore";
import { FeatherCheck, FeatherLock, FeatherMail } from "@subframe/core";

type LoginFormValues = {
  email: string;
  password: string;
};

export const LoginPage = () => {
  const navigate = useNavigate();
  const signInWithPassword = useAuthStore((state) => state.signInWithPassword);
  const clearError = useAuthStore((state) => state.clearError);
  const authError = useAuthStore((state) => state.error);
  const isLoading = useAuthStore((state) => state.isLoading);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  React.useEffect(() => {
    return () => {
      clearError();
    };
  }, [clearError]);

  const emailField = register("email", {
    required: "Email is required.",
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: "Enter a valid email address.",
    },
    onChange: () => clearError(),
  });

  const passwordField = register("password", {
    required: "Password is required.",
    minLength: {
      value: 6,
      message: "Password must be at least 6 characters.",
    },
    onChange: () => clearError(),
  });

  const onSubmit = handleSubmit(async (values) => {
    const user = await signInWithPassword(values);
    console.log("Authenticated user:", user);
    // navigate("/home", { replace: true });
  });

  return (
    <AuthLayout
      form={
        <form onSubmit={onSubmit}>
          <LoginForm
            logo="https://res.cloudinary.com/subframe/image/upload/v1711417511/shared/t4qorgih4yjwudzjfkxq.png"
            title="Login"
            description="Use your registered email and added password to login into the application"
            loginFields={
              <LoginFields
                emailField={
                  <TextField
                    className="h-auto w-full flex-none"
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
                    error={Boolean(errors.password)}
                    variant="filled"
                    label="Password"
                    helpText={errors.password?.message}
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
                variant="brand-primary"
                size="large"
                icon={<FeatherCheck />}
                loading={isLoading}
                type="submit"
              >
                Continue
              </Button>
            }
          />
          {authError ? (
            <Alert
              variant="error"
              className="w-full mt-4"
              title="Authentication Error"
              description={authError}
            />
          ) : null}
        </form>
      }
    ></AuthLayout>
  );
};
