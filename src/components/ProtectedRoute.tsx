import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export default function ProtectedRoute({ children }: Props) {
  const user = localStorage.getItem("herhealth-user");

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  try {
    const parsed = JSON.parse(user);

    if (!parsed.loggedIn) {
      return <Navigate to="/login" replace />;
    }
  } catch {
    localStorage.removeItem("herhealth-user");
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}