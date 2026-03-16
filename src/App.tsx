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
  const isLoading = useAuthStore((state) => state.isLoading);

  if (isLoading) {
    return <AuthLoadingScreen message="Checking session..." />;
  }

  return <Navigate to={user ? "/home" : "/login"} replace />;
}

function ProtectedRoute() {
  const user = useAuthStore((state) => state.user);
  const isLoading = useAuthStore((state) => state.isLoading);

  if (isLoading) {
    return <AuthLoadingScreen message="Loading your workspace..." />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

function PublicRoute() {
  const user = useAuthStore((state) => state.user);
  const isLoading = useAuthStore((state) => state.isLoading);

  // if (isLoading) {
  //   return <AuthLoadingScreen message="Preparing login..." />;
  // }

  // if (user) {
  //   return <Navigate to="/home" replace />;
  // }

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
