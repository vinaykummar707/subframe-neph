import React from "react";
import { BrowserRouter, Navigate, Outlet, Route, Routes } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";
import { HomePage } from "./pages/HomePage";
import { LoginPage } from "./pages/LoginPage";
import { OrganizationsPage } from "./pages/OrganizationsPage";
import { useAuthStore } from "./store/authStore";
import { CreateAccountPage } from "./pages/CreateAccountPage";
import { AddOrganizationPage } from "./pages/AddOrganizationPage";
import { AddHospitalPage } from "./pages/AddHospitalPage";
import { Role } from "./enums/enumRole";

function useAuthState() {
  return useAuthStore(
    useShallow((state) => ({
      user: state.user,
      onboardingTracker: state.onboardingTracker,
      isLoading: state.isLoading,
      profile: state.profile,
    }))
  );
}

function getOnboardingRedirect(onboardingTracker: any) {
  if (!onboardingTracker.has_created_organization) return "/add-organization";
  if (!onboardingTracker.has_created_hospital) return "/create-hospital";
  return null; // has_fully_onboarded handled by caller
}

function App() {
  React.useEffect(() => {
    const unsubscribe = useAuthStore.getState().initializeAuth();
    return unsubscribe;
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RootRedirect />}>
          <Route path="/" element={null} />
        </Route>
        <Route element={<PublicRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/create-account" element={<CreateAccountPage />} />
        </Route>
        <Route element={<OnboardingRoute />}>
          <Route path="/add-organization" element={<AddOrganizationPage />} />
          <Route path="/create-hospital" element={<AddHospitalPage />} />
          <Route
            path="/add-hospital-admin"
            element={<div>Add Hospital Admin Page</div>}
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
  const { user, onboardingTracker, isLoading, profile } = useAuthState();

  // ✅ Single loading gate — isLoading covers session + all data fetches
  if (isLoading) return <AuthLoadingScreen message="Checking session..." />;
  if (!user) return <Navigate to="/login" replace />;

  // ✅ Only ORGANIZATION_OWNER goes through onboarding flow
  if (profile?.role.role_name === Role.ORGANIZATION_OWNER) {
    // onboardingTracker is null means fetch failed — send to home and let ProtectedRoute handle it
    if (onboardingTracker) {
      const redirect = getOnboardingRedirect(onboardingTracker);
      if (redirect) return <Navigate to={redirect} replace />;
    }
  }

  return <Navigate to="/home" replace />;
}

function ProtectedRoute() {
  const { user, onboardingTracker, isLoading, profile } = useAuthState();

  if (isLoading) return <AuthLoadingScreen message="Loading your workspace..." />;
  if (!user && !isLoading) return <Navigate to="/login" replace />;

  // ✅ Only enforce onboarding check for ORGANIZATION_OWNER
  // Other roles (staff, admins) have no onboardingTracker and should pass through freely
  if (profile?.role.role_name === Role.ORGANIZATION_OWNER) {
    if (!onboardingTracker || !onboardingTracker.has_fully_onboarded) {
      return <Navigate to="/add-organization" replace />;
    }
  }

  return <Outlet />;
}

function OnboardingRoute() {
  const { user, onboardingTracker, isLoading, profile } = useAuthState();

  if (isLoading) return <AuthLoadingScreen message="Loading your profile..." />;
  if (!user) return <Navigate to="/login" replace />;

  // ✅ Non-owners should never be on onboarding routes
  if (profile?.role.role_name !== Role.ORGANIZATION_OWNER) {
    return <Navigate to="/home" replace />;
  }

  // ✅ No separate null loading — isLoading already covered this
  if (!onboardingTracker) return <Navigate to="/home" replace />;
  if (onboardingTracker.has_fully_onboarded) return <Navigate to="/home" replace />;

  return <Outlet />;
}

function PublicRoute() {
  const { user, isLoading } = useAuthState();

  if (isLoading) return <AuthLoadingScreen message="Preparing login..." />;
  if (user) return <Navigate to="/" replace />;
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
