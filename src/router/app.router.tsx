import { lazy } from "react";
import { createBrowserRouter, Navigate } from "react-router";
import {
  AuthenticatedRoute,
  NotAuthenticatedRoute,
} from "@/components/routes/ProtectedRoutes";
import { AppLayout } from "@/components/layouts/AppLayout";

const LoginPage = lazy(
  () => import("@/features/auth/presentation/pages/LoginPage")
);
const RegisterPage = lazy(
  () => import("@/features/auth/presentation/pages/RegisterPage")
);
const DebtsListPage = lazy(
  () => import("@/features/debts/presentation/pages/DebtsListPage")
);
const DebtDetailPage = lazy(
  () => import("@/features/debts/presentation/pages/DebtDetailPage")
);
const CreateDebtPage = lazy(
  () => import("@/features/debts/presentation/pages/CreateDebtPage")
);

export const appRouter = createBrowserRouter([
  {
    path: "/",
    element: (
      <AuthenticatedRoute>
        <AppLayout>
          <DebtsListPage />
        </AppLayout>
      </AuthenticatedRoute>
    ),
  },
  {
    path: "/debts/new",
    element: (
      <AuthenticatedRoute>
        <AppLayout>
          <CreateDebtPage />
        </AppLayout>
      </AuthenticatedRoute>
    ),
  },
  {
    path: "/debts/:id",
    element: (
      <AuthenticatedRoute>
        <AppLayout>
          <DebtDetailPage />
        </AppLayout>
      </AuthenticatedRoute>
    ),
  },

  {
    path: "/auth/login",
    element: (
      <NotAuthenticatedRoute>
        <LoginPage />
      </NotAuthenticatedRoute>
    ),
  },
  {
    path: "/auth/register",
    element: (
      <NotAuthenticatedRoute>
        <RegisterPage />
      </NotAuthenticatedRoute>
    ),
  },

  {
    path: "*",
    element: <Navigate to="/" />,
  },
]);
