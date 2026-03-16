import React from "react";
import {
  BrowserRouter,
  Navigate,
  Outlet,
  Route,
  Routes,
} from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { LoginPage } from "./pages/LoginPage";
import { OrganizationsPage } from "./pages/OrganizationsPage";
import { useAuthStore } from "./store/authStore";
import { CreateAccountPage } from "./pages/CreateAccountPage";
import { AddOrganizationPage } from "./pages/AddOrganizationPage";
import { AddHospitalPage } from "./pages/AddHospitalPage";

function App() {
  const initializeAuth = useAuthStore((state) => state.initializeAuth);

  React.useEffect(() => {
    const unsubscribe = initializeAuth();

    return unsubscribe;
  }, [initializeAuth]);

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RootRedirect />}>
          <Route path="/" element={null} />
        </Route>
        <Route element={<PublicRoute />}>
          <Route path="/login" element={<LoginPage />} />
        </Route>
        <Route element={<PublicRoute />}>
          <Route path="/create-account" element={<CreateAccountPage />} />
        </Route>
        <Route element={<OnboardingRoute />}>
          <Route path="/add-organization" element={<AddOrganizationPage />} />
        </Route>
        <Route element={<OnboardingRoute />}>
          <Route
            path="/create-hospital"
            element={<AddHospitalPage />}
          />
        </Route>
        <Route element={<OnboardingRoute />}>
          <Route
            path="/add-hospital-admin"
            element={<div>Add Hospital Admin Page (To be implemented)</div>}
          />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="/home" element={<HomePage />}>
            <Route index element={<OrganizationsPage />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

function RootRedirect() {
  const user = useAuthStore((state) => state.user);
  const onboardingTracker = useAuthStore((state) => state.onboardingTracker);
  const isLoading = useAuthStore((state) => state.isLoading);

  if (isLoading) {
    return <AuthLoadingScreen message="Checking session..." />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // If user is logged in but onboarding tracker is not loaded yet, show loading
  if (!onboardingTracker) {
    return <AuthLoadingScreen message="Loading your profile..." />;
  }

  // Check onboarding conditions in order
  if (!onboardingTracker.has_created_organization) {
    return <Navigate to="/add-organization" replace />;
  }

  if (!onboardingTracker.has_created_hospital) {
    // Navigate to hospital creation page (to be created)
    return <Navigate to="/create-hospital" replace />;
  }

  if (!onboardingTracker.has_added_hospital_admin) {
    // Navigate to add hospital admin page (to be created)
    return <Navigate to="/add-hospital-admin" replace />;
  }

  // All onboarding steps complete
  if (onboardingTracker.has_fully_onboarded) {
    return <Navigate to="/home" replace />;
  }

  // Fallback to home
  return <Navigate to="/home" replace />;
}

function ProtectedRoute() {
  const user = useAuthStore((state) => state.user);
  const onboardingTracker = useAuthStore((state) => state.onboardingTracker);
  const isLoading = useAuthStore((state) => state.isLoading);

  if (isLoading) {
    return <AuthLoadingScreen message="Loading your workspace..." />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // All onboarding completed
  if (!onboardingTracker || !onboardingTracker.has_fully_onboarded) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

function OnboardingRoute() {
  const user = useAuthStore((state) => state.user);
  const onboardingTracker = useAuthStore((state) => state.onboardingTracker);
  const isLoading = useAuthStore((state) => state.isLoading);

  if (isLoading) {
    return <AuthLoadingScreen message="Loading your profile..." />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!onboardingTracker) {
    return <AuthLoadingScreen message="Loading your profile..." />;
  }

  // If all onboarding steps are complete, redirect to home
  if (onboardingTracker.has_fully_onboarded) {
    return <Navigate to="/home" replace />;
  }

  return <Outlet />;
}

function PublicRoute() {
  const user = useAuthStore((state) => state.user);
  const isLoading = useAuthStore((state) => state.isLoading);

  if (isLoading) {
    return <AuthLoadingScreen message="Preparing login..." />;
  }

  // If user is already authenticated, redirect to home
  if (user) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

function AuthLoadingScreen({ message }: { message: string }) {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-neutral-50 px-6">
      <span className="text-body font-body text-subtext-color">{message}</span>
    </div>
  );
}

export default App;
