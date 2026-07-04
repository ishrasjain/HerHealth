import { Navigate } from "react-router-dom";

const AuthRedirect = () => {
  const user = localStorage.getItem("herhealth-user");

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  try {
    const parsed = JSON.parse(user);

    if (parsed.loggedIn) {
      return <Navigate to="/home" replace />;
    }
  } catch {
    localStorage.removeItem("herhealth-user");
  }

  return <Navigate to="/login" replace />;
};

export default AuthRedirect;