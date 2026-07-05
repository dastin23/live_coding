import { createBrowserRouter, Navigate, Outlet } from "react-router-dom";

import Login from "../pages/Login";
import Validation from "../pages/Validation";
import Dashboard from "../pages/Dashboard";
import BusinessTrip from "../pages/BusinessTrip";
import CreateBusinessTrip from "../pages/CreateBusinessTrip";
import Vehicle from "../pages/Vehicle";

import MainLayout from "../layouts/MainLayout";

interface ProtectedRouteProps {
  children?: React.ReactNode;
}

function ProtectedRoute({ children }: ProtectedRouteProps) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/" replace />;
  }

  return children ? <>{children}</> : <Outlet />;
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },

  {
    path: "/validation",
    element: (
      <ProtectedRoute>
        <Validation />
      </ProtectedRoute>
    ),
  },

  {
    element: (
      <ProtectedRoute>
        <MainLayout />
      </ProtectedRoute>
    ),

    children: [
      {
        path: "/dashboard",
        element: <Dashboard />,
      },

      {
        path: "/business-trip",
        element: <BusinessTrip />,
      },

      {
        path: "/business-trip/create",
        element: <CreateBusinessTrip />,
      },

      {
        path: "/vehicle",
        element: <Vehicle />,
      },
    ],
  },
]);